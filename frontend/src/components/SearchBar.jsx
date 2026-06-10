import React from 'react'

export default function SearchBar({ keyword, tag, onKeyword, onTag, onClear }) {
  return (
    <div className="search-bar">
      <div className="search-field">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search by keyword…"
          value={keyword}
          onChange={(e) => onKeyword(e.target.value)}
        />
      </div>
      <div className="search-field">
        <span className="search-icon">#</span>
        <input
          className="search-input"
          placeholder="Filter by tag…"
          value={tag}
          onChange={(e) => onTag(e.target.value)}
        />
      </div>
      {(keyword || tag) && (
        <button className="btn-clear" onClick={onClear} title="Clear filters">
          Clear
        </button>
      )}
    </div>
  )
}
