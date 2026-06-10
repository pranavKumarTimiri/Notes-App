import React, { useState, useEffect, useCallback } from 'react'
import { api } from './api'
import NoteCard from './components/NoteCard'
import NoteModal from './components/NoteModal'
import SearchBar from './components/SearchBar'

export default function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editNote, setEditNote] = useState(null)
  const [keyword, setKeyword] = useState('')
  const [tag, setTag] = useState('')
  const [toast, setToast] = useState('')

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true)
      const data = keyword || tag
        ? await api.search(tag, keyword)
        : await api.getNotes()
      setNotes(data)
      setError('')
    } catch (e) {
      setError('Could not connect to the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }, [keyword, tag])

  useEffect(() => {
    const t = setTimeout(loadNotes, 300)
    return () => clearTimeout(t)
  }, [loadNotes])

  async function handleSave(data) {
    try {
      if (editNote) {
        await api.updateNote(editNote.id, data)
        showToast('Note updated.')
      } else {
        await api.createNote(data)
        showToast('Note created.')
      }
      setShowModal(false)
      setEditNote(null)
      loadNotes()
    } catch (e) {
      setError(e.message)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this note?')) return
    try {
      await api.deleteNote(id)
      showToast('Note deleted.')
      loadNotes()
    } catch (e) {
      setError(e.message)
    }
  }

  function openCreate() { setEditNote(null); setShowModal(true) }
  function openEdit(note) { setEditNote(note); setShowModal(true) }
  function handleTagClick(t) { setTag(t); setKeyword('') }
  function clearSearch() { setKeyword(''); setTag('') }

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-left">
          <span className="logo-icon">📝</span>
          <h1 className="app-title">Notes</h1>
        </div>
        <button className="btn primary new-btn" onClick={openCreate}>
          + New Note
        </button>
      </header>

      {/* ── Search ── */}
      <div className="search-wrapper">
        <SearchBar
          keyword={keyword}
          tag={tag}
          onKeyword={setKeyword}
          onTag={setTag}
          onClear={clearSearch}
        />
      </div>

      {/* ── Active filters pill ── */}
      {(keyword || tag) && (
        <div className="filter-info">
          Showing results for
          {keyword && <span className="filter-pill">"{keyword}"</span>}
          {tag && <span className="filter-pill">#{tag}</span>}
          — {notes.length} note{notes.length !== 1 ? 's' : ''}
        </div>
      )}

      {/* ── Error banner ── */}
      {error && <div className="error-banner">{error}</div>}

      {/* ── Notes grid ── */}
      <main className="notes-grid-wrapper">
        {loading ? (
          <div className="state-message">Loading…</div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🗒️</div>
            <p>{keyword || tag ? 'No notes match your search.' : 'No notes yet — create your first one!'}</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={openEdit}
                onDelete={handleDelete}
                onTagClick={handleTagClick}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Modal ── */}
      {showModal && (
        <NoteModal
          note={editNote}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditNote(null) }}
        />
      )}

      {/* ── Toast ── */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
