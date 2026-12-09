import { useEffect, useRef, useState } from 'react'

export default function TodoForm({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  function handleSubmit(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (cleanTitle) onSubmit(cleanTitle)
  }

  return (
    <div className="overlay" onMouseDown={event => { if (event.target === event.currentTarget) onCancel() }}>
      <form className="task-modal" onSubmit={handleSubmit} aria-labelledby="form-heading">
        <div className="modal-symbol">＋</div>
        <button type="button" className="icon-button modal-close" onClick={onCancel} aria-label="Close">×</button>
        <p className="section-kicker">MAKE IT HAPPEN</p>
        <h2 id="form-heading">Add a task</h2>
        <label htmlFor="task-title">What would you like to do?</label>
        <input ref={inputRef} id="task-title" maxLength={120} value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. Plan the week ahead" />
        <div className="modal-actions">
          <button type="button" className="cancel-button" onClick={onCancel}>Cancel</button>
          <button className="add-button" type="submit" disabled={!title.trim()}>Add task <span aria-hidden="true">↗</span></button>
        </div>
      </form>
    </div>
  )
}
