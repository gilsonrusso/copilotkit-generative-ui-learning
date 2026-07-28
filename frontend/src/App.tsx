import './App.css';
import { ChatArea } from './components/ChatArea';
import { Sidebar } from './components/Sidebar';
import { CopilotKitWrapper } from './providers/CopilotKitWrapper';

function App() {
  return (
    <CopilotKitWrapper>
      <div className="app-container">
        <Sidebar />
        <ChatArea />
      </div>
    </CopilotKitWrapper>
  );
}

export default App;
