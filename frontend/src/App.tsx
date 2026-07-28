import { LangGraphHttpAgent } from '@ag-ui/langgraph';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { v4 as uuidv4 } from "uuid";
import './App.css';

interface AGUIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'reasoning' | string;
  content?: string;
}

function App() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AGUIMessage[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const feedEndRef = useRef<HTMLDivElement>(null);

  // Initialize the LangGraph HTTP Agent pointing to the FastAPI backend (running on port 8002)
  const agent = useMemo(() => {
    return new LangGraphHttpAgent({
      url: 'http://localhost:8002',
      threadId: 'session-' + uuidv4(),
    });
  }, []);

  // Listen to agent updates & verify connection
  useEffect(() => {
    const subscription = agent.subscribe({
      onMessagesChanged: ({ messages }) => {
        // Map messages into state
        setMessages(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          messages.map((msg: any) => ({
            id: msg.id || Math.random().toString(),
            role: msg.role,
            content: typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content),
          }))
        );
      },
      onStateChanged: ({ state }) => {
        console.log('AG-UI Agent State Sync:', state);
      },
    });

    // Initial connection ping
    fetch('http://localhost:8002/')
      .then(() => setIsConnected(true))
      .catch(() => setIsConnected(false));

    return () => {
      subscription.unsubscribe();
    };
  }, [agent]);

  // Scroll viewport to bottom on message list or state updates
  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isRunning]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isRunning) return;

    const userText = input.trim();
    setInput('');
    setIsRunning(true);

    try {
      // Add the user message to the local agent instance
      agent.addMessage({
        id: crypto.randomUUID(),
        role: 'user',
        content: userText,
      });

      // Run the agent. The client handles HTTP event streaming automatically.
      await agent.runAgent();
      setIsConnected(true);
    } catch (error) {
      console.error('Failed to run agent stream:', error);
      setIsConnected(false);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Panel */}
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon">A</div>
          <div>
            <h1 className="logo-text">AG-UI Studio</h1>
            <p className="logo-subtitle">LangGraph Agent</p>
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

      {/* Chat Area */}
      <main className="chat-area">
        <header className="chat-header">
          <h2 className="header-title">
            Conversation Thread <span className="text-accent">#default</span>
          </h2>
        </header>

        {/* Message Feed */}
        <div className="message-feed">
          {messages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✨</div>
              <h3 className="empty-title">Ready to Collaborate</h3>
              <p className="empty-text">
                Your AG-UI LangGraph server is configured. Send a message to start interacting with the agent in real-time.
              </p>
            </div>
          ) : (
            messages
              .filter((msg) => msg.role !== 'system') // Hide system logs
              .map((msg) => (
                <div key={msg.id} className={`message-row ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                  <div className="message-bubble">
                    <div className="message-content">
                      <span className="bold">{msg.role === 'user' ? 'You' : 'Agent'}:</span> {msg.content}
                    </div>
                  </div>
                </div>
              ))
          )}
          {isRunning && (
            <div className="typing-indicator">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          )}
          <div ref={feedEndRef} />
        </div>

        {/* Input Area */}
        <footer className="input-area">
          <form className="input-form" onSubmit={handleSend}>
            <input
              type="text"
              className="chat-input"
              placeholder="Ask anything to the agent..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isRunning}
            />
            <button type="submit" className="send-button" disabled={isRunning || !input.trim()}>
              <svg className="send-icon" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </footer>
      </main>
    </div>
  );
}

export default App;
