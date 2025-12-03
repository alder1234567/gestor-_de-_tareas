import { useState } from 'react';
import './TaskCard.css';

const TaskCard = ({ task, onDelete, onToggle, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const getPriorityEmoji = (priority) => {
    const emojis = { alta: '🔴', media: '🟡', baja: '🟢' };
    return emojis[priority] || '⚪';
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      personal: '👤',
      trabajo: '💼',
      compras: '🛒',
      salud: '💪',
      otros: '📌'
    };
    return emojis[category] || '📌';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !task.completed;
  };

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim()
      });
      setIsEditing(false);
    }
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''} ${isOverdue(task.dueDate) ? 'overdue' : ''}`}>
      <div className="task-card-header">
        <div className="task-checkbox-wrapper">
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            id={`task-${task.id}`}
          />
          <label htmlFor={`task-${task.id}`} className="checkbox-label"></label>
        </div>
        <div className="task-meta">
          <span className="task-priority" title="Prioridad">
            {getPriorityEmoji(task.priority)}
          </span>
          <span className="task-category" title="Categoría">
            {getCategoryEmoji(task.category)}
          </span>
        </div>
        <button
          className="btn-close"
          onClick={() => onDelete(task.id)}
          title="Eliminar tarea"
        >
          ✕
        </button>
      </div>

      {isEditing ? (
        <div className="task-edit-mode">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input-title"
            maxLength="100"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-input-description"
            maxLength="500"
          />
          <div className="edit-buttons">
            <button
              className="btn-save"
              onClick={handleSaveEdit}
            >
              💾 Guardar
            </button>
            <button
              className="btn-cancel"
              onClick={() => {
                setEditTitle(task.title);
                setEditDescription(task.description);
                setIsEditing(false);
              }}
            >
              ✕ Cancelar
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-content" onClick={() => !task.completed && setIsEditing(true)}>
            <h3 className="task-title">{task.title}</h3>
            {task.description && <p className="task-description">{task.description}</p>}
          </div>

          <div className="task-footer">
            {task.dueDate && (
              <span className={`task-due-date ${isOverdue(task.dueDate) ? 'overdue-text' : ''}`}>
                📅 {formatDate(task.dueDate)}
              </span>
            )}
            {task.dueDate && isOverdue(task.dueDate) && (
              <span className="overdue-badge">⚠️ Vencida</span>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;
