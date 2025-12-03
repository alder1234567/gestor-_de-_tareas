import './Stats.css';

const Stats = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const highPriority = tasks.filter(t => t.priority === 'alta' && !t.completed).length;

  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-content">
          <span className="stat-label">Total</span>
          <span className="stat-value">{total}</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">⏳</div>
        <div className="stat-content">
          <span className="stat-label">Pendientes</span>
          <span className="stat-value">{active}</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">✅</div>
        <div className="stat-content">
          <span className="stat-label">Completadas</span>
          <span className="stat-value">{completed}</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon">🔴</div>
        <div className="stat-content">
          <span className="stat-label">Prioritarias</span>
          <span className="stat-value">{highPriority}</span>
        </div>
      </div>

      {total > 0 && (
        <div className="progress-section">
          <div className="progress-label">
            <span>Progreso General</span>
            <span className="progress-percent">{completionRate}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stats;
