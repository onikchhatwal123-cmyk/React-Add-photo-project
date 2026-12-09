export default function TodoCard({ todo, index, onToggle, onDelete }) {
  return (
    <article className={`todo-card ${todo.completed ? 'is-complete' : ''}`} style={{ '--card-index': index % 8 }}>
      <div className="card-topline">
        <span className={`status-pill ${todo.completed ? 'status-done' : 'status-open'}`}>
          <span className="status-dot" />{todo.completed ? 'Completed' : 'In progress'}
        </span>
        <button className="icon-button delete-button" onClick={onDelete} aria-label={`Delete ${todo.title}`} title="Delete task">×</button>
      </div>
      <h3 className="todo-title">{todo.title}</h3>
      <div className="card-bottomline">
        <span className="task-source">{todo.local ? 'YOUR TASK' : `TASK ${String(todo.id).padStart(2, '0')}`}</span>
        <button className={`complete-button ${todo.completed ? 'completed' : ''}`} onClick={onToggle} aria-pressed={todo.completed}>
          <span className="check-mark" aria-hidden="true">{todo.completed ? '✓' : ''}</span>
          {todo.completed ? 'Done' : 'Mark done'}
        </button>
      </div>
    </article>
  )
}
