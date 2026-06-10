import React, { useState, useEffect, useRef } from 'react'

export default function NoteModal({ note, onSave, onClose }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState([])
  const [error, setError] = useState('')
  const titleRef = useRef(null)

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
      setTags(note.tags)
    }
    titleRef.current?.focus()
  }, [note])

  function addTag() {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, '-')
    if (t && !tags.includes(t)) setTags([...tags, t])
    setTagInput('')
  }

  function removeTag(t) {
    setTags(tags.filter((x) => x !== t))
  }

  function handleTagKey(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag()
    }
  }

  function handleSubmit() {
    if (!title.trim()) { setError('Title is required.'); return }
    if (!content.trim()) { setError('Content is required.'); return }
    onSave({ title: title.trim(), content: content.trim(), tags })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{note ? 'Edit Note' : 'New Note'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <label className="form-label">Title</label>
        <input
          ref={titleRef}
          className="form-input"
          placeholder="Note title…"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError('') }}
        />

        <label className="form-label">Content</label>
        <textarea
          className="form-textarea"
          placeholder="Write your note…"
          value={content}
          onChange={(e) => { setContent(e.target.value); setError('') }}
          rows={6}
        />

        <label className="form-label">Tags</label>
        <div className="tag-input-row">
          <input
            className="form-input"
            placeholder="Add tag, press Enter…"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKey}
          />
          <button className="btn-add-tag" onClick={addTag}>Add</button>
        </div>
        <div className="tag-list modal-tags">
          {tags.map((t) => (
            <span key={t} className="tag removable">
              #{t}
              <button onClick={() => removeTag(t)} className="tag-remove">✕</button>
            </span>
          ))}
        </div>

        <div className="modal-footer">
          <button className="btn secondary" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={handleSubmit}>
            {note ? 'Save Changes' : 'Create Note'}
          </button>
        </div>
      </div>
    </div>
  )
}
