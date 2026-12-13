import importlib.util
import pathlib
import tempfile
import unittest

source = pathlib.Path(__file__).resolve().parents[1] / "backend" / "server.py"
spec = importlib.util.spec_from_file_location("english_server", source)
server = importlib.util.module_from_spec(spec)
spec.loader.exec_module(server)

class StoreTest(unittest.TestCase):
    def test_history_remains_across_connections_and_sync_is_idempotent(self):
        with tempfile.TemporaryDirectory() as directory:
            database = pathlib.Path(directory) / "progress.db"
            record = {"id":"test-1","at":"2026-12-01T06:00:00.000Z","kind":"visit","data":{"id":"past-simple"}}
            store = server.ProgressStore(database)
            store.merge([record, record])
            self.assertEqual(server.ProgressStore(database).read(), [record])

    def test_reset_blocks_replayed_older_events(self):
        with tempfile.TemporaryDirectory() as directory:
            store = server.ProgressStore(pathlib.Path(directory) / "progress.db")
            old = {"id":"test-1","at":"2026-12-01T06:00:00.000Z","kind":"visit","data":{"id":"past-simple"}}
            reset = {"id":"reset-1","at":"2026-12-02T06:00:00.000Z","kind":"reset","data":{}}
            store.merge([old, reset])
            store.merge([old])
            self.assertEqual(store.read(), [reset])

    def test_invalid_payload_is_atomic(self):
        with tempfile.TemporaryDirectory() as directory:
            store = server.ProgressStore(pathlib.Path(directory) / "progress.db")
            with self.assertRaises(ValueError):
                store.merge([{"id":"x","at":"bad","kind":"visit","data":{}}])
            self.assertEqual(store.read(), [])
