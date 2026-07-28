import { Box, Typography } from '@mui/material';
import { CopilotChat } from "@copilotkit/react-core/v2";

export function ChatArea() {
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'relative',
        background: 'transparent',
      }}
    >
      {/* Chat Header */}
      <Box
        component="header"
        sx={{
          height: 72,
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backdropFilter: 'blur(8px)',
          background: 'rgba(11, 12, 16, 0.5)',
          zIndex: 10,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: '#ffffff',
            fontSize: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          Copilot Chat Session{' '}
          <Box component="span" sx={{ color: '#66fcf1', fontWeight: 'bold' }}>
            #lesson2
          </Box>
        </Typography>
      </Box>

      {/* Chat Container */}
      <Box sx={{ flexGrow: 1, height: 'calc(100% - 72px)', width: '100%' }}>
        <CopilotChat
          agentId="lesson2_agent"
          labels={{
            chatInputPlaceholder: "Ask anything to the agent...",
            welcomeMessageText: "Hello! I am lesson2_agent. Ask me to perform data analysis or charts.",
          }}
        />
      </Box>
    </Box>
  );
}
