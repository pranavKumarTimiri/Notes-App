import json
import uuid
import os
import sys
import time
from datetime import datetime, timezone
from typing import List, Optional
from models import NoteCreate, NoteUpdate

NOTES_FILE = os.path.join(os.path.dirname(__file__), "notes.json")
LOCK_FILE  = NOTES_FILE + ".lock"

# ── Cross-platform file locking ───────────────────────────────────────────────

if sys.platform == "win32":
    import msvcrt

    def _acquire_lock(lock_fh):
        while True:
            try:
                msvcrt.locking(lock_fh.fileno(), msvcrt.LK_NBLCK, 1)
                return
            except OSError:
                time.sleep(0.01)

    def _release_lock(lock_fh):
        try:
            msvcrt.locking(lock_fh.fileno(), msvcrt.LK_UNLCK, 1)
        except OSError:
            pass
else:
    import fcntl

    def _acquire_lock(lock_fh):
        fcntl.flock(lock_fh, fcntl.LOCK_EX)

    def _release_lock(lock_fh):
        fcntl.flock(lock_fh, fcntl.LOCK_UN)


class _FileLock:
    """Context manager that holds an exclusive lock via a separate .lock file."""

    def __init__(self, path: str):
        self.path = path
        self._fh = None

    def __enter__(self):
        self._fh = open(self.path, "w")
        _acquire_lock(self._fh)
        return self

    def __exit__(self, *_):
        _release_lock(self._fh)
        self._fh.close()
        try:
            os.remove(self.path)
        except OSError:
            pass


# ── Repository ────────────────────────────────────────────────────────────────

class NoteRepository:
    def __init__(self):
        if not os.path.exists(NOTES_FILE):
            self._write_notes([])

    # ── Internal helpers ──────────────────────────────────────────────────

    def _read_notes(self) -> List[dict]:
        try:
            with open(NOTES_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            return []

    def _write_notes(self, notes: List[dict]) -> None:
        """Atomic write: write to .tmp then rename (works on Windows too)."""
        tmp = NOTES_FILE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(notes, f, indent=2, ensure_ascii=False)
            f.flush()
            os.fsync(f.fileno())
        # os.replace is atomic on both Windows and POSIX
        if os.path.exists(NOTES_FILE):
            os.remove(NOTES_FILE)   # Windows requires explicit removal before replace
        os.replace(tmp, NOTES_FILE)

    # ── CRUD ──────────────────────────────────────────────────────────────

    def create(self, data: NoteCreate) -> dict:
        with _FileLock(LOCK_FILE):
            notes = self._read_notes()
            now = datetime.now(timezone.utc).isoformat()
            note = {
                "id": str(uuid.uuid4()),
                "title": data.title,
                "content": data.content,
                "tags": [t.strip().lower() for t in data.tags],
                "created_at": now,
                "updated_at": now,
            }
            notes.append(note)
            self._write_notes(notes)
            return note

    def get_all(self) -> List[dict]:
        notes = self._read_notes()
        return sorted(notes, key=lambda n: n["updated_at"], reverse=True)

    def get_by_id(self, note_id: str) -> Optional[dict]:
        return next((n for n in self._read_notes() if n["id"] == note_id), None)

    def update(self, note_id: str, data: NoteUpdate) -> Optional[dict]:
        with _FileLock(LOCK_FILE):
            notes = self._read_notes()
            for note in notes:
                if note["id"] == note_id:
                    if data.title is not None:
                        note["title"] = data.title
                    if data.content is not None:
                        note["content"] = data.content
                    if data.tags is not None:
                        note["tags"] = [t.strip().lower() for t in data.tags]
                    note["updated_at"] = datetime.now(timezone.utc).isoformat()
                    self._write_notes(notes)
                    return note
        return None

    def delete(self, note_id: str) -> bool:
        with _FileLock(LOCK_FILE):
            notes = self._read_notes()
            new_notes = [n for n in notes if n["id"] != note_id]
            if len(new_notes) == len(notes):
                return False
            self._write_notes(new_notes)
            return True

    def search(self, tag: str = "", keyword: str = "") -> List[dict]:
        notes = self._read_notes()
        tag = tag.strip().lower()
        keyword = keyword.strip().lower()

        results = []
        for note in notes:
            tag_match = (not tag) or (tag in note["tags"])
            kw_match  = (not keyword) or (
                keyword in note["title"].lower()
                or keyword in note["content"].lower()
                or any(keyword in t for t in note["tags"])
            )
            if tag_match and kw_match:
                results.append(note)

        return sorted(results, key=lambda n: n["updated_at"], reverse=True)
    