import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [inputDate, setInputDate] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (inputValue.trim()) {
      setTasks([...tasks, { id: Date.now(), text: inputValue, completed: false, dueDate: inputDate }]);
      setInputValue('');
      setInputDate('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const updateTaskDate = (id, dueDate) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, dueDate } : t));
  };

  const isOverdue = (dueDate, completed) => {
    if (!dueDate || completed) return false;
    return new Date(dueDate) < new Date();
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return 'Hoy';
    if (date.toDateString() === tomorrow.toDateString()) return 'Mañana';
    
    return date.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' });
  };

  const getDaysUntil = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    const diffTime = date - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const setQuickDate = (id, days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    const dateString = date.toISOString().split('T')[0];
    updateTaskDate(id, dateString);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📝 Gestor de Tareas</h1>
      </header>

      <div className="container">
        <div className="form-section">
          <input
            type="text"
            placeholder="Agregar nueva tarea..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            className="input"
          />
          <input
            type="date"
            value={inputDate}
            onChange={(e) => setInputDate(e.target.value)}
            className="input-date"
          />
          <button onClick={addTask} className="btn">Agregar</button>
        </div>

        <div className="stats">
          <span>Total: <strong>{tasks.length}</strong></span>
          <span>Completadas: <strong>{tasks.filter(t => t.completed).length}</strong></span>
          <span>Pendientes: <strong>{tasks.filter(t => !t.completed).length}</strong></span>
        </div>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <li className="empty">No hay tareas</li>
          ) : (
            tasks.map(task => (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue(task.dueDate, task.completed) ? 'overdue' : ''}`}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="checkbox"
                />
                <div className="task-content">
                  <span className="task-text">{task.text}</span>
                  {task.dueDate && (
                    <div className="date-info">
                      <span className={`task-date ${isOverdue(task.dueDate, task.completed) ? 'date-overdue' : ''}`}>
                        📅 {formatDate(task.dueDate)}
                      </span>
                      {getDaysUntil(task.dueDate) >= 0 && getDaysUntil(task.dueDate) <= 3 && (
                        <span className="days-badge">{getDaysUntil(task.dueDate)} días</span>
                      )}
                    </div>
                  )}
                </div>
                <div className="date-controls">
                  <button onClick={() => setQuickDate(task.id, 1)} className="quick-date" title="Mañana">🔜</button>
                  <button onClick={() => setQuickDate(task.id, 7)} className="quick-date" title="Una semana">📆</button>
                  <input
                    type="date"
                    value={task.dueDate}
                    onChange={(e) => updateTaskDate(task.id, e.target.value)}
                    className="date-input"
                    title="Establecer fecha de vencimiento"
                  />
                </div>
                <button onClick={() => deleteTask(task.id)} className="btn-delete">✕</button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
