import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#66fcf1', // Cyan accent
      light: '#9efffb',
      dark: '#1fb5ab',
      contrastText: '#0b0c10',
    },
    secondary: {
      main: '#45f3ff', // Bright blue/cyan
      contrastText: '#0b0c10',
    },
    background: {
      default: '#0b0c10', // Deep black/gray
      paper: 'rgba(31, 40, 51, 0.45)', // Glassmorphic background base
    },
    text: {
      primary: '#c5c6c7',
      secondary: '#8b949e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0b0c10',
          backgroundImage: 'radial-gradient(circle at 50% 50%, #1a1e29 0%, #0b0c10 100%)',
          backgroundAttachment: 'fixed',
          color: '#c5c6c7',
          overflow: 'hidden',
          height: '100vh',
          width: '100vw',
          margin: 0,
          padding: 0,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(31, 40, 51, 0.45)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        },
      },
    },
  },
});
