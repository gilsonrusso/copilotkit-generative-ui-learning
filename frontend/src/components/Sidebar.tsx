import { useServerStatus } from '../providers/ServerStatusContext';

export function Sidebar() {
  const isConnected = useServerStatus();


  return (
    <aside className="sidebar">
      <div className="logo-container">
        <div className="logo-icon">C</div>
        <div>
          <h1 className="logo-text">CopilotKit</h1>
          <p className="logo-subtitle">Studio Console</p>
        </div>
      </div>

      <div className="sidebar-section">
        <h2 className="sidebar-title">Server Status</h2>
        <div className="status-indicator">
          <span className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`}></span>
          <span>{isConnected ? 'FastAPI Connected' : 'FastAPI Disconnected'}</span>
        </div>
      </div>

      <div className="sidebar-section">
        <h2 className="sidebar-title">Active Agent</h2>
        <div className="agent-card">
          <div className="agent-header">
            <div className="agent-avatar">🤖</div>
            <span className="agent-name">lesson2_agent</span>
          </div>
          <p className="agent-desc">
            Lesson 2 chart agent configured to run using Google Gemini with dynamic port binding.
          </p>
        </div>
      </div>
    </aside>
  );
}
