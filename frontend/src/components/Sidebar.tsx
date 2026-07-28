import { Box, Typography, Avatar, Paper } from '@mui/material';
import AndroidIcon from '@mui/icons-material/Android';
import CircleIcon from '@mui/icons-material/Circle';
import { useServerStatus } from '../providers/ServerStatusContext';

export function Sidebar() {
  const isConnected = useServerStatus();

  return (
    <Box
      component="aside"
      sx={{
        width: 320,
        background: 'rgba(15, 22, 36, 0.6)',
        backdropFilter: 'blur(16px)',
        borderRight: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        padding: 3,
        gap: 3,
        flexShrink: 0,
        height: '100%',
      }}
    >
      {/* Logo Section */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar
          sx={{
            width: 40,
            height: 40,
            background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
            color: '#0b0c10',
            fontWeight: 800,
            fontSize: '20px',
            fontFamily: '"Roboto", sans-serif',
            boxShadow: '0 0 15px rgba(102, 252, 241, 0.2)',
            borderRadius: '12px',
          }}
        >
          C
        </Avatar>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: '22px',
              color: '#ffffff',
              lineHeight: 1.1,
              letterSpacing: '-0.5px',
            }}
          >
            CopilotKit
          </Typography>
          <Typography
            sx={{
              fontSize: '10px',
              color: '#66fcf1',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              marginTop: 0.2,
            }}
          >
            Studio Console
          </Typography>
        </Box>
      </Box>

      {/* Server Status Section */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Typography
          variant="caption"
          sx={{
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            color: '#8b949e',
          }}
        >
          Server Status
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            fontSize: '12px',
            padding: '6px 12px',
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            width: 'fit-content',
          }}
        >
          <CircleIcon
            sx={{
              fontSize: '8px',
              color: isConnected ? '#00ff88' : '#ff3366',
              filter: isConnected ? 'drop-shadow(0 0 4px #00ff88)' : 'drop-shadow(0 0 4px #ff3366)',
            }}
          />
          <Typography variant="body2" sx={{ fontSize: '13px', color: '#c5c6c7' }}>
            {isConnected ? 'FastAPI Connected' : 'FastAPI Disconnected'}
          </Typography>
        </Box>
      </Box>

      {/* Active Agent Section */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Typography
          variant="caption"
          sx={{
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            color: '#8b949e',
          }}
        >
          Active Agent
        </Typography>
        <Paper
          sx={{
            padding: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
            borderRadius: '16px',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                backgroundColor: 'rgba(102, 252, 241, 0.1)',
                border: '1px solid #66fcf1',
                color: '#66fcf1',
              }}
            >
              <AndroidIcon sx={{ fontSize: '20px' }} />
            </Avatar>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                color: '#ffffff',
                fontSize: '15px',
              }}
            >
              lesson2_agent
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              fontSize: '13px',
              color: '#8b949e',
              lineHeight: 1.4,
            }}
          >
            Lesson 2 chart agent configured to run using Google Gemini with dynamic port binding.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
