import { useState } from 'react';
import './TaskForm.css';

const TaskForm = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('media');
  const [category, setCategory] = useState('personal');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState({});

  const categories = ['personal', 'trabajo', 'compras', 'salud', 'otros'];

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'El título es requerido';
    if (title.length > 100) newErrors.title = 'El título no debe exceder 100 caracteres';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      dueDate,
    });

    setTitle('');
    setDescription('');
    setPriority('media');
    setCategory('personal');
    setDueDate('');
    setErrors({});
  };

  return (
    <div className="task-form">
      <h2>Nueva Tarea</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Título *</label>
          <input
            id="title"
            type="text"
            placeholder="¿Qué necesitas hacer?"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors({ ...errors, title: '' });
            }}
            className={errors.title ? 'error' : ''}
            maxLength="100"
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
          <span className="char-count">{title.length}/100</span>
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            placeholder="Agrega más detalles..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            maxLength="500"
          />
          <span className="char-count">{description.length}/500</span>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Prioridad</label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="baja">🟢 Baja</option>
              <option value="media">🟡 Media</option>
              <option value="alta">🔴 Alta</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category">Categoría</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Fecha de Vencimiento</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-submit">
          ➕ Agregar Tarea
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
