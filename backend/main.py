from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import NoteCreate, NoteUpdate
from repository import NoteRepository

app = FastAPI(title="Notes & Tags Manager API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

repo = NoteRepository()


@app.post("/notes", status_code=201)
def create_note(note: NoteCreate):
    return repo.create(note)


@app.get("/notes")
def get_notes():
    return repo.get_all()


@app.get("/notes/search")
def search_notes(tag: str = "", keyword: str = ""):
    return repo.search(tag=tag, keyword=keyword)


@app.get("/notes/{note_id}")
def get_note(note_id: str):
    note = repo.get_by_id(note_id)
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note


@app.put("/notes/{note_id}")
def update_note(note_id: str, note: NoteUpdate):
    updated = repo.update(note_id, note)
    if not updated:
        raise HTTPException(status_code=404, detail="Note not found")
    return updated


@app.delete("/notes/{note_id}", status_code=204)
def delete_note(note_id: str):
    deleted = repo.delete(note_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Note not found")
