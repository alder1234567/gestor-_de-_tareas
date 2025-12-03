import TaskCard from './TaskCard';
import './TaskList.css';

const TaskList = ({ tasks, onDelete, onToggle, onUpdate }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>No hay tareas</h3>
        <p>¡Crea una nueva tarea para comenzar!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <div className="tasks-grid">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
            onUpdate={onUpdate}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
