import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import "@copilotkit/react-core/v2/styles.css";

import './App.css';
import { useState } from 'react';
import { ThemeProvider, useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { theme } from './theme';
import { ChatArea } from './components/ChatArea';
import { Sidebar } from './components/Sidebar';
import { CopilotKitWrapper } from './providers/CopilotKitWrapper';

function App() {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <CopilotKitWrapper>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
          {/* Desktop Sidebar (Permanent) */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, height: '100%' }}>
            <Sidebar />
          </Box>

          {/* Mobile/Tablet Sidebar (Drawer) */}
          <Drawer
            anchor="left"
            open={isMobile && sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            slotProps={{
              paper: {
                sx: {
                  width: 320,
                  backgroundColor: 'rgba(15, 22, 36, 0.95)',
                  backdropFilter: 'blur(16px)',
                  borderRight: '1px solid rgba(255, 255, 255, 0.08)',
                },
              },
            }}
          >
            <Sidebar />
          </Drawer>

          {/* Main Chat Area */}
          <ChatArea onToggleSidebar={toggleSidebar} showMenuButton={isMobile} />
        </Box>
      </ThemeProvider>
    </CopilotKitWrapper>
  );
}

export default App;
