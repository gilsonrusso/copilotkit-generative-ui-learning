import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import "@copilotkit/react-core/v2/styles.css";

import './App.css';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { theme } from './theme';
import { ChatArea } from './components/ChatArea';
import { Sidebar } from './components/Sidebar';
import { CopilotKitWrapper } from './providers/CopilotKitWrapper';

function App() {
  return (
    <CopilotKitWrapper>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
          <Sidebar />
          <ChatArea />
        </Box>
      </ThemeProvider>
    </CopilotKitWrapper>
  );
}

export default App;
