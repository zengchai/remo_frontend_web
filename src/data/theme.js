// src/theme/theme.js
import { createTheme } from '@mui/material/styles';

const blackTheme = createTheme({
  palette: {
    mode: 'dark', // This sets the overall dark mode
    primary: {
      main: '#000000', // Pure black
      light: '#333333', // Dark gray
      dark: '#000000', // Black
      contrastText: '#ffffff', // White text
    },
    secondary: {
      main: '#ff5722', // Orange accent color for contrast
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff', // Dark background
      paper: '#1e1e1e', // Slightly lighter for paper surfaces
    },
    text: {
      primary: '#ffffff', // White text
      default: '#000000', // White text
      secondary: 'rgba(255, 255, 255, 0.7)', // Slightly transparent white
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Buttons won't uppercase text
          borderRadius: '8px', // Slightly rounded corners
        },
      },
    },
  },
});

export default blackTheme;