import React from 'react'

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

export default function NoteCard({ note, onEdit, onDelete, onTagClick }) {
  return (
    <div className="note-card">
      <div className="note-card-header">
        <h3 className="note-title">{note.title}</h3>
        <span className="note-time">{timeAgo(note.updated_at)}</span>
      </div>
      <p className="note-content">{note.content}</p>
      <div className="note-footer">
        <div className="tag-list">
          {note.tags.map((tag) => (
            <button
              key={tag}
              className="tag"
              onClick={() => onTagClick(tag)}
              title={`Filter by #${tag}`}
            >
              #{tag}
            </button>
          ))}
        </div>
        <div className="note-actions">
          <button className="btn-icon edit" onClick={() => onEdit(note)} title="Edit">
            ✏️
          </button>
          <button className="btn-icon delete" onClick={() => onDelete(note.id)} title="Delete">
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}
