from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from http.client import HTTPResponse
from http.cookies import SimpleCookie
import importlib.util
from io import BytesIO
import json
from pathlib import Path
import sqlite3
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch


source = Path(__file__).resolve().parents[1] / "backend" / "server.py"
spec = importlib.util.spec_from_file_location("english_profile_server", source)
server = importlib.util.module_from_spec(spec)
spec.loader.exec_module(server)

PASSWORD = "mot de passe de test"
ATTEMPT = {"id": "activity-1", "at": "2026-12-01T06:00:00.000Z", "kind": "attempt",
           "data": {"id": "past-simple", "score": 7}}
MOCK = {"id": "activity-1", "at": "2026-12-01T06:30:00.000Z", "kind": "mock",
        "data": {"id": "ielts-reading", "score": 9}}
RESET = {"id": "reset-1", "at": "2026-12-02T06:00:00.000Z", "kind": "reset", "data": {}}
LEGACY = {"id": "legacy-1", "at": "2026-11-30T06:00:00.000Z", "kind": "visit",
          "data": {"id": "past-simple"}}
HOST = "127.0.0.1:8765"


class MemorySocket:
    def __init__(self, request):
        self.request = request
        self.response = bytearray()

    def makefile(self, mode, *args):
        return BytesIO(self.request)

    def sendall(self, data):
        self.response.extend(data)


class ProfileTest(unittest.TestCase):
    def setUp(self):
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.path = Path(directory.name) / "progress.sqlite3"

    def start(self):
        store = server.ProgressStore(self.path)
        handler = server.handler_for(store, 8765)

        class QuietHandler(handler):
            def log_message(self, format, *args):
                pass

        self.handler = QuietHandler

    def request(self, method, path, payload=None, cookie=None, origin=None):
        headers = {"Host": HOST}
        if payload is not None:
            headers["Content-Type"] = "application/json"
        if cookie:
            headers["Cookie"] = cookie
        if origin:
            headers["Origin"] = origin
        body = json.dumps(payload).encode() if payload is not None else b""
        with self.raw_request(method, path, headers, body) as response:
            body = response.read()
            content = json.loads(body) if response.headers.get_content_type() == "application/json" else {}
            return response.status, content, response.getheader("Set-Cookie")

    def raw_request(self, method, path, headers=None, body=b""):
        headers = {"Host": HOST, **(headers or {}), "Content-Length": str(len(body))}
        fields = "".join(f"{key}: {value}\r\n" for key, value in headers.items())
        request = f"{method} /api/{path} HTTP/1.0\r\n{fields}\r\n".encode() + body
        transport = MemorySocket(request)
        self.handler(transport, ("127.0.0.1", 4567), None)
        response = HTTPResponse(MemorySocket(bytes(transport.response)), method=method)
        response.begin()
        return response

    def register(self, name, **options):
        status, session, cookie = self.request("POST", "register", {"name": name, "password": PASSWORD, **options})
        self.assertEqual(status, 200, session)
        return session, cookie

    def progress(self, cookie=None, events=None):
        if events is None:
            return self.request("GET", "progress", cookie=cookie)
        return self.request("POST", "progress", {"version": 1, "events": events}, cookie)

    def put_legacy_database(self):
        with closing(sqlite3.connect(self.path)) as connection, connection:
            connection.execute(
                "CREATE TABLE events (id TEXT PRIMARY KEY, at TEXT NOT NULL, kind TEXT NOT NULL, data TEXT NOT NULL)"
            )
            connection.execute("CREATE INDEX event_time ON events(at, id)")
            connection.execute("INSERT INTO events VALUES (?, ?, ?, ?)",
                               (LEGACY["id"], LEGACY["at"], LEGACY["kind"], json.dumps(LEGACY["data"])))

    def test_existing_history_is_claimed_by_first_profile(self):
        self.put_legacy_database()
        self.start()
        self.assertEqual(self.request("GET", "session")[:2],
                         (200, {"profile": None, "legacyAvailable": True, "hasProfiles": False}))
        self.assertEqual(self.progress()[:2], (200, {"version": 1, "events": [LEGACY]}))

        session, owner = self.register("Camille", claimLegacy=True)
        self.assertEqual(session["profile"]["name"], "Camille")
        self.assertEqual(session["hasProfiles"], True)
        self.assertEqual(session["legacyAvailable"], False)
        self.assertEqual(self.progress(owner)[:2], (200, {"version": 1, "events": [LEGACY]}))
        self.assertEqual(self.progress()[0], 401)
        self.assertEqual(self.progress(events=[ATTEMPT])[0], 401)
        _, other = self.register("Morgan")
        self.assertEqual(self.progress(other)[:2], (200, {"version": 1, "events": []}))

    def test_later_registration_cannot_claim_unassigned_history(self):
        self.put_legacy_database()
        self.start()
        _, owner = self.register("Camille", claimLegacy=False)
        self.assertEqual(self.progress(owner)[:2], (200, {"version": 1, "events": []}))
        self.assertEqual(self.request("POST", "register", {"name": "Morgan", "password": PASSWORD,
                                                           "claimLegacy": True})[0], 409)
        self.assertEqual(self.progress()[0], 401)

    def test_claim_is_atomic_during_concurrent_registration(self):
        self.put_legacy_database()
        self.start()
        with ThreadPoolExecutor(max_workers=2) as pool:
            attempts = list(pool.map(lambda name: self.request("POST", "register", {
                "name": name, "password": PASSWORD, "claimLegacy": True,
            }), ("Camille", "Morgan")))
        self.assertCountEqual([attempt[0] for attempt in attempts], [200, 409])
        owner_cookie = next(attempt[2] for attempt in attempts if attempt[0] == 200)
        self.assertEqual(self.progress(owner_cookie)[1]["events"], [LEGACY])

    def test_identical_event_ids_and_reset_are_scoped_to_each_profile(self):
        self.start()
        _, first = self.register("Camille")
        _, second = self.register("Morgan")
        self.assertEqual(self.progress(first, [ATTEMPT, ATTEMPT])[1]["events"], [ATTEMPT])
        self.assertEqual(self.progress(second, [MOCK, MOCK])[1]["events"], [MOCK])
        self.assertEqual(self.progress(first, [RESET])[1]["events"], [RESET])
        self.assertEqual(self.progress(first, [ATTEMPT])[1]["events"], [RESET])
        self.assertEqual(self.progress(second)[1]["events"], [MOCK])

    def test_stale_tab_cannot_read_or_write_under_another_profiles_cookie(self):
        self.start()
        first, _ = self.register("Camille")
        _, active = self.register("Morgan")
        body = json.dumps({"version": 1, "events": [ATTEMPT]}).encode()
        stale_headers = {"X-English-Profile": str(first["profile"]["id"]),
                         "Cookie": active, "Content-Type": "application/json"}
        with self.raw_request("POST", "progress", stale_headers, body) as response:
            self.assertEqual(response.status, 409)
        with self.raw_request("GET", "progress", stale_headers) as response:
            self.assertEqual(response.status, 409)
        self.assertEqual(self.progress(active)[1]["events"], [])

    def test_restart_keeps_profile_login_and_progress(self):
        self.start()
        session, signed_in = self.register("Camille")
        cookie = next(iter(SimpleCookie(signed_in).values()))
        self.assertTrue(cookie["httponly"])
        self.assertIn(cookie["samesite"], {"Lax", "Strict"})
        self.assertEqual(self.progress(signed_in, [MOCK])[1]["events"], [MOCK])
        self.start()
        self.assertEqual(self.request("GET", "session", cookie=signed_in)[:2], (200, session))
        self.assertEqual(self.progress(signed_in)[1]["events"], [MOCK])
        status, logged_in, cookie = self.request("POST", "login", {"name": "Camille", "password": PASSWORD})
        self.assertEqual((status, logged_in), (200, session))
        self.assertEqual(self.progress(cookie)[1]["events"], [MOCK])

    def test_logout_revokes_token_and_registration_rejects_duplicate_names(self):
        self.start()
        session, cookie = self.register(" Camille ")
        self.assertEqual(session["profile"]["name"], "Camille")
        self.assertEqual(self.request("POST", "register", {"name": "camille", "password": PASSWORD})[0], 409)

        status, logged_out, cleared_cookie = self.request("POST", "logout", cookie=cookie)
        self.assertEqual((status, logged_out["profile"]), (200, None))
        self.assertEqual(next(iter(SimpleCookie(cleared_cookie).values()))["max-age"], "0")
        self.assertEqual(self.request("GET", "session", cookie=cookie)[1]["profile"], None)
        self.assertEqual(self.progress(cookie)[0], 401)

    def test_credentials_are_validated_and_cross_origin_mutation_is_blocked(self):
        self.start()
        for payload in ({"name": "", "password": PASSWORD}, {"name": "Camille", "password": "short"},
                        {"name": "Camille", "password": PASSWORD, "claimLegacy": "true"}):
            with self.subTest(payload=payload):
                self.assertEqual(self.request("POST", "register", payload)[0], 400)
        credentials = {"name": "Camille", "password": PASSWORD}
        self.assertEqual(self.request("POST", "register", credentials, origin="https://example.test")[0], 403)
        self.register("Camille")
        self.assertEqual(self.request("POST", "login", {**credentials, "password": "mauvais mot de passe"})[0], 401)
        self.assertEqual(self.request("POST", "login", {**credentials, "name": "Morgan"})[0], 401)

    def test_material_endpoints_stream_only_allowlisted_files_inside_materials_root(self):
        materials = self.path.parent / "ANGLAIS"
        materials.mkdir()
        (materials / "Piste 1.mp3.mpeg").write_bytes(b"0123456789")
        (materials / "Révision.pdf").write_bytes(b"%PDF-testing")
        (materials / "unlisted.pdf").write_bytes(b"unlisted")
        (materials.parent / "private.pdf").write_bytes(b"private")
        project = materials.parent / "english-mastery"
        manifest = project / "backend" / "materials.json"
        manifest.parent.mkdir(parents=True)
        manifest.write_text(json.dumps({"track": "Piste 1.mp3.mpeg", "review": "Révision.pdf",
                                        "escape": "../private.pdf", "missing": "missing.pdf"}), encoding="utf-8")
        with patch.object(server, "ROOT", project):
            self.start()

        self.assertEqual(self.request("GET", "materials")[:2], (200, {"ids": ["track", "review"]}))
        with self.raw_request("GET", "materials/review") as response:
            self.assertEqual((response.status, response.headers.get_content_type(), response.read()),
                             (200, "application/pdf", b"%PDF-testing"))
        with self.raw_request("HEAD", "materials/track") as response:
            self.assertEqual((response.status, response.getheader("Content-Length"), response.read()), (200, "10", b""))
        with self.raw_request("GET", "materials/track", {"Range": "bytes=2-5"}) as response:
            self.assertEqual((response.status, response.getheader("Content-Range"), response.read()),
                             (206, "bytes 2-5/10", b"2345"))
        with self.raw_request("GET", "materials/track", {"Range": "bytes=-2"}) as response:
            self.assertEqual((response.status, response.read()), (206, b"89"))
        with self.raw_request("GET", "materials/track", {"Range": "bytes=12-"}) as response:
            self.assertEqual((response.status, response.getheader("Content-Range")), (416, "bytes */10"))
        for path in ("escape", "missing", "unlisted.pdf", "../private.pdf", "%2e%2e%2fprivate.pdf"):
            with self.subTest(path=path):
                self.assertEqual(self.request("GET", "materials/" + path)[0], 404)
