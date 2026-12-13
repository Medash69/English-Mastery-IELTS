"""English Mastery local HTTP server and SQLite event store."""
import argparse
from contextlib import closing
from datetime import datetime
from hashlib import pbkdf2_hmac, sha256
from hmac import compare_digest
from http.cookies import CookieError, SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from os import fstat
from pathlib import Path
import re
import secrets
import sqlite3
from threading import Timer
from time import time
import unicodedata
from urllib.parse import quote, urlsplit
import webbrowser

ROOT = Path(__file__).resolve().parents[1]
KINDS = {"attempt", "visit", "study", "setting", "draft", "writing", "speaking",
         "review", "diagnostic", "ielts-diagnostic", "mock", "mock-draft", "reset"}
DATE = re.compile(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z")
KEY = re.compile(r"[A-Za-z0-9_-]{1,100}")
MAX_BODY = 16 * 1024 * 1024
MAX_AUTH_BODY = 4096
SESSION_TOKEN = re.compile(r"[A-Za-z0-9_-]{43}")
SESSION_AGE = 30 * 24 * 60 * 60
MATERIAL_PREFIX = "/api/materials/"
BYTE_RANGE = re.compile(r"bytes=([0-9]{0,20})-([0-9]{0,20})")
MATERIAL_TYPES = {".pdf": "application/pdf", ".mp3": "audio/mpeg", ".mpeg": "audio/mpeg", ".wav": "audio/wav",
                  ".m4a": "audio/mp4", ".aac": "audio/aac", ".ogg": "audio/ogg", ".flac": "audio/flac",
                  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
                  ".md": "text/markdown; charset=utf-8", ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}


class ApiError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def credentials(payload):
    name, password = payload.get("name"), payload.get("password")
    if not isinstance(name, str):
        raise ApiError(400, "Saisis un nom de profil.")
    name = unicodedata.normalize("NFC", name.strip())
    if not 1 <= len(name) <= 40 or any(unicodedata.category(c).startswith("C") for c in name):
        raise ApiError(400, "Le nom du profil doit contenir de 1 à 40 caractères valides.")
    if not isinstance(password, str) or not 8 <= len(password) <= 128:
        raise ApiError(400, "Le mot de passe doit contenir de 8 à 128 caractères.")
    try:
        password = password.encode("utf-8")
    except UnicodeError as error:
        raise ApiError(400, "Le mot de passe contient un caractère invalide.") from error
    return name, password


def password_digest(password, salt):
    return pbkdf2_hmac("sha256", password, salt, 600_000)


def token_digest(token):
    return sha256(token.encode("ascii")).digest() if token else None


def event_record(event):
    if not isinstance(event, dict):
        raise ValueError("Format d’événement invalide")
    key, at, kind, data = (event.get(field) for field in ("id", "at", "kind", "data"))
    if not (isinstance(key, str) and KEY.fullmatch(key) and
            isinstance(at, str) and DATE.fullmatch(at) and
            isinstance(kind, str) and kind in KINDS and isinstance(data, dict)):
        raise ValueError("Format d’événement invalide")
    datetime.fromisoformat(at.replace("Z", "+00:00"))
    return key, at, kind, json.dumps(data, ensure_ascii=False, allow_nan=False)


def material_catalog(project):
    local = project / "materials"
    root = (local if local.is_dir() else project.parent).resolve()
    manifest = project / "backend" / "materials.json"
    try:
        entries = json.loads(manifest.read_text(encoding="utf-8-sig"))
    except FileNotFoundError:
        entries = {}
    paths = {}
    for key, value in entries.items():
        if KEY.fullmatch(key) and isinstance(value, str):
            relative = Path(value)
            if not relative.anchor and ".." not in relative.parts and relative.suffix.lower() in MATERIAL_TYPES:
                paths[key] = relative if relative.parts[0] in {"Bourse Dreem", "Navigate B1"} else Path("ANGLAIS") / relative
    return root, paths


def material_file(root, relative):
    try:
        path = (root / relative).resolve(strict=True)
        if path.is_relative_to(root / relative.parts[0]) and path.is_file():
            return path
    except (OSError, RuntimeError, ValueError):
        pass
    return None


def range_bounds(header, size):
    match = BYTE_RANGE.fullmatch(header.strip())
    if not match or not any(match.groups()) or size == 0:
        return None
    first, last = match.groups()
    if first:
        start = int(first)
        end = min(int(last), size - 1) if last else size - 1
    else:
        start, end = max(size - int(last), 0), size - 1
    return (start, end) if start <= end else None


class ProgressStore:
    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with closing(self.connect()) as connection, connection:
            connection.execute("PRAGMA journal_mode=WAL")
            connection.execute("BEGIN IMMEDIATE")
            connection.execute(
                "CREATE TABLE IF NOT EXISTS profiles (id INTEGER PRIMARY KEY, name TEXT NOT NULL, "
                "name_key TEXT NOT NULL UNIQUE, salt BLOB NOT NULL, password_digest BLOB NOT NULL)"
            )
            connection.execute(
                "CREATE TABLE IF NOT EXISTS sessions (token_digest BLOB PRIMARY KEY, "
                "profile_id INTEGER NOT NULL REFERENCES profiles(id) ON DELETE CASCADE, expires INTEGER NOT NULL)"
            )
            connection.execute(
                "CREATE TABLE IF NOT EXISTS progress_events (profile_id INTEGER NOT NULL, id TEXT NOT NULL, "
                "at TEXT NOT NULL, kind TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (profile_id, id))"
            )
            connection.execute(
                "CREATE INDEX IF NOT EXISTS progress_event_time ON progress_events(profile_id, at, id)"
            )
            # Profile ID zero stores the previous single-user history until first registration.
            if connection.execute("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'events'").fetchone():
                connection.execute("INSERT INTO progress_events SELECT 0, id, at, kind, data FROM events")
                connection.execute("DROP TABLE events")

    def connect(self):
        connection = sqlite3.connect(self.path, timeout=10)
        connection.execute("PRAGMA foreign_keys=ON")
        return connection

    @staticmethod
    def has_profiles(connection):
        return connection.execute("SELECT 1 FROM profiles LIMIT 1").fetchone() is not None

    @staticmethod
    def session_profile(connection, token):
        if token:
            row = connection.execute(
                "SELECT profiles.id, profiles.name FROM profiles JOIN sessions ON sessions.profile_id = profiles.id "
                "WHERE sessions.token_digest = ? AND sessions.expires > ?", (token_digest(token), int(time())),
            ).fetchone()
            if row:
                return {"id": row[0], "name": row[1]}
        return None

    def session_state(self, connection, token):
        profile = self.session_profile(connection, token)
        has_profiles = self.has_profiles(connection)
        legacy_available = not has_profiles and connection.execute(
            "SELECT 1 FROM progress_events WHERE profile_id = 0 LIMIT 1"
        ).fetchone() is not None
        return {"profile": profile, "hasProfiles": has_profiles, "legacyAvailable": legacy_available}

    def session(self, token):
        with closing(self.connect()) as connection, connection:
            connection.execute("BEGIN")
            return self.session_state(connection, token)

    def start_session(self, connection, profile_id, previous_token):
        token = secrets.token_urlsafe(32)
        now = int(time())
        connection.execute("DELETE FROM sessions WHERE expires <= ? OR token_digest = ?",
                           (now, token_digest(previous_token)))
        connection.execute("INSERT INTO sessions VALUES (?, ?, ?)", (token_digest(token), profile_id, now + SESSION_AGE))
        return self.session_state(connection, token), token

    def register(self, name, password, claim_legacy, previous_token):
        salt = secrets.token_bytes(16)
        digest = password_digest(password, salt)
        with closing(self.connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            if claim_legacy and self.has_profiles(connection):
                raise ApiError(409, "Seul le premier profil peut récupérer la progression existante.")
            try:
                profile_id = connection.execute(
                    "INSERT INTO profiles (name, name_key, salt, password_digest) VALUES (?, ?, ?, ?)",
                    (name, name.casefold(), salt, digest),
                ).lastrowid
            except sqlite3.IntegrityError as error:
                raise ApiError(409, "Ce nom de profil est déjà utilisé.") from error
            if claim_legacy:
                connection.execute("UPDATE progress_events SET profile_id = ? WHERE profile_id = 0", (profile_id,))
            return self.start_session(connection, profile_id, previous_token)

    def login(self, name, password, previous_token):
        with closing(self.connect()) as connection, connection:
            row = connection.execute(
                "SELECT id, salt, password_digest FROM profiles WHERE name_key = ?", (name.casefold(),)
            ).fetchone()
            salt, stored_digest = row[1:] if row else (bytes(16), bytes(32))
            if not compare_digest(password_digest(password, salt), stored_digest) or row is None:
                raise ApiError(401, "Nom de profil ou mot de passe incorrect.")
            return self.start_session(connection, row[0], previous_token)

    def logout(self, token):
        with closing(self.connect()) as connection, connection:
            connection.execute("DELETE FROM sessions WHERE token_digest = ?", (token_digest(token),))
            return self.session_state(connection, None)

    def progress_profile(self, connection, token, expected_profile):
        profile = self.session_profile(connection, token)
        if profile is None and self.has_profiles(connection):
            raise ApiError(401, "Connecte-toi à ton profil pour accéder à ta progression.")
        scope = str(profile["id"]) if profile else "legacy"
        if expected_profile is not None and expected_profile != scope:
            raise ApiError(409, "Le profil actif a changé. Recharge la page.")
        return profile["id"] if profile else 0

    @staticmethod
    def read_events(connection, profile_id):
        rows = connection.execute(
            "SELECT id, at, kind, data FROM progress_events WHERE profile_id = ? ORDER BY at, id",
            (profile_id,),
        )
        return [{"id": key, "at": at, "kind": kind, "data": json.loads(data)}
                for key, at, kind, data in rows]

    def read(self, token=None, expected_profile=None):
        with closing(self.connect()) as connection, connection:
            connection.execute("BEGIN")
            profile_id = self.progress_profile(connection, token, expected_profile)
            return self.read_events(connection, profile_id)

    def merge(self, events, token=None, expected_profile=None):
        if not isinstance(events, list) or len(events) > 50000:
            raise ValueError("Le nombre d’événements est invalide")
        records = [event_record(event) for event in events]
        with closing(self.connect()) as connection, connection:
            connection.execute("BEGIN IMMEDIATE")
            profile_id = self.progress_profile(connection, token, expected_profile)
            connection.executemany("INSERT OR IGNORE INTO progress_events VALUES (?, ?, ?, ?, ?)",
                                   ((profile_id, *record) for record in records))
            reset = connection.execute(
                "SELECT at, id FROM progress_events WHERE profile_id = ? AND kind = 'reset' "
                "ORDER BY at DESC, id DESC LIMIT 1", (profile_id,),
            ).fetchone()
            if reset:
                connection.execute("DELETE FROM progress_events WHERE profile_id = ? AND (at, id) < (?, ?)",
                                   (profile_id, *reset))
            return self.read_events(connection, profile_id)


def handler_for(store, port):
    cookie_name = f"english_mastery_{port}"
    materials_root, materials = material_catalog(ROOT)

    class AppHandler(SimpleHTTPRequestHandler):
        extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                          ".js": "text/javascript; charset=utf-8",
                          ".md": "text/plain; charset=utf-8",
                          ".webmanifest": "application/manifest+json"}

        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(ROOT / "frontend"), **kwargs)

        def end_headers(self):
            self.send_header("X-Content-Type-Options", "nosniff")
            super().end_headers()

        def reply(self, content, status=200, cookie=None):
            body = json.dumps(content, ensure_ascii=False).encode("utf-8")
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            if cookie is not None:
                self.send_header("Set-Cookie", cookie)
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)

        def valid_host(self):
            return self.headers.get("Host") in {f"127.0.0.1:{port}", f"localhost:{port}"}

        def session_token(self):
            cookies = SimpleCookie()
            try:
                cookies.load(self.headers.get("Cookie", ""))
            except CookieError:
                return None
            cookie = cookies.get(cookie_name)
            return cookie.value if cookie and SESSION_TOKEN.fullmatch(cookie.value) else None

        @staticmethod
        def session_cookie(token):
            value = token or ""
            age = SESSION_AGE if token else 0
            return f"{cookie_name}={value}; Path=/api; Max-Age={age}; HttpOnly; SameSite=Strict"

        def read_payload(self, limit):
            if self.headers.get_content_type() != "application/json":
                raise ApiError(415, "Le format de la requête doit être JSON.")
            try:
                size = int(self.headers.get("Content-Length", "0"))
                if not 0 < size <= limit:
                    raise ApiError(413, "La taille de la requête est invalide.")
                payload = json.loads(self.rfile.read(size))
                if not isinstance(payload, dict):
                    raise ValueError("Expected a JSON object")
            except (ValueError, UnicodeError, RecursionError) as error:
                raise ApiError(400, "La requête contient des données invalides.") from error
            return payload

        def reply_progress(self, token, events=None):
            expected_profile = self.headers.get("X-English-Profile")
            try:
                if self.command == "POST":
                    result = store.merge(events, token, expected_profile)
                else:
                    result = store.read(token, expected_profile)
            except (ValueError, UnicodeError, RecursionError) as error:
                raise ApiError(400, "La sauvegarde contient des données invalides.") from error
            self.reply({"version": 1, "events": result})

        def reply_material(self, key):
            relative = materials.get(key)
            path = material_file(materials_root, relative) if relative is not None else None
            if path is None:
                self.send_error(404)
                return
            try:
                resource = path.open("rb")
            except OSError:
                self.send_error(404)
                return
            with resource:
                size = fstat(resource.fileno()).st_size
                byte_range = self.headers.get("Range")
                if byte_range is None:
                    start, end = 0, size - 1
                    self.send_response(200)
                else:
                    bounds = range_bounds(byte_range, size)
                    if bounds is None:
                        self.send_response(416)
                        self.send_header("Content-Range", f"bytes */{size}")
                        self.send_header("Content-Length", "0")
                        self.end_headers()
                        return
                    start, end = bounds
                    self.send_response(206)
                    self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                remaining = end - start + 1
                self.send_header("Content-Type", MATERIAL_TYPES[relative.suffix.lower()])
                self.send_header("Content-Length", str(remaining))
                self.send_header("Content-Disposition", "inline; filename*=UTF-8''" + quote(relative.name))
                self.send_header("Accept-Ranges", "bytes")
                self.end_headers()
                if self.command != "HEAD":
                    resource.seek(start)
                    while remaining and (chunk := resource.read(min(remaining, 64 * 1024))):
                        self.wfile.write(chunk)
                        remaining -= len(chunk)

        def do_GET(self):
            path = urlsplit(self.path).path
            if not self.valid_host():
                self.send_error(400)
            elif path == "/api/session":
                self.reply(store.session(self.session_token()))
            elif path == "/api/materials":
                self.reply({"ids": [key for key, relative in materials.items()
                                    if material_file(materials_root, relative) is not None]})
            elif path.startswith(MATERIAL_PREFIX):
                self.reply_material(path.removeprefix(MATERIAL_PREFIX))
            elif path == "/api/progress":
                try:
                    self.reply_progress(self.session_token())
                except ApiError as error:
                    self.reply({"error": str(error)}, error.status)
            elif path.startswith("/api/"):
                self.send_error(404)
            elif self.command == "HEAD":
                super().do_HEAD()
            else:
                super().do_GET()

        def do_HEAD(self):
            self.do_GET()

        def list_directory(self, path):
            self.send_error(404)
            return None

        def do_POST(self):
            if not self.valid_host():
                self.send_error(400)
                return
            path = urlsplit(self.path).path
            if path not in {"/api/progress", "/api/login", "/api/logout", "/api/register"}:
                self.send_error(404)
                return
            origin = self.headers.get("Origin")
            if origin and origin != "http://" + self.headers.get("Host"):
                self.reply({"error": "L’origine de la requête est invalide."}, 403)
                return
            token = self.session_token()
            try:
                if path == "/api/progress":
                    payload = self.read_payload(MAX_BODY)
                    if payload.get("version") != 1:
                        raise ApiError(400, "Version de sauvegarde inconnue.")
                    self.reply_progress(token, payload.get("events"))
                elif path == "/api/logout":
                    self.reply(store.logout(token), cookie=self.session_cookie(None))
                else:
                    payload = self.read_payload(MAX_AUTH_BODY)
                    name, password = credentials(payload)
                    if path == "/api/register":
                        claim_legacy = payload.get("claimLegacy", False)
                        if not isinstance(claim_legacy, bool):
                            raise ApiError(400, "Le choix de récupération de progression est invalide.")
                        session, token = store.register(name, password, claim_legacy, token)
                    else:
                        session, token = store.login(name, password, token)
                    self.reply(session, cookie=self.session_cookie(token))
            except ApiError as error:
                self.reply({"error": str(error)}, error.status)

    return AppHandler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8765")))
    parser.add_argument("--listen", default="127.0.0.1")
    parser.add_argument("--db", type=Path, default=ROOT / "data" / "progress.sqlite3")
    parser.add_argument("--open", action="store_true", help="Ouvrir le navigateur")
    args = parser.parse_args()
    store = ProgressStore(args.db)
    url = f"http://127.0.0.1:{args.port}/"
    with ThreadingHTTPServer((args.listen, args.port), handler_for(store, args.port)) as server:
        print(f"English Mastery  {url}  |  Ctrl+C pour arrêter", flush=True)
        if args.open:
            Timer(0.25, webbrowser.open, (url,)).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
