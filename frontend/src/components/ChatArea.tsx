import { CopilotChat } from "@copilotkit/react-core/v2";

export function ChatArea() {
  return (
    <main className="chat-area">
      <header className="chat-header">
        <h2 className="header-title">
          Copilot Chat Session <span className="text-accent">#lesson2</span>
        </h2>
      </header>

      <div style={{ flexGrow: 1, height: 'calc(100% - 72px)', width: '100%' }}>
        <CopilotChat
          agentId="lesson2_agent"
          labels={{
            chatInputPlaceholder: "Ask anything to the agent...",
            welcomeMessageText: "Hello! I am lesson2_agent. Ask me to perform data analysis or charts.",
          }}
        />
      </div>
    </main>
  );
}
