import { createTheme } from '@mui/material/styles';
export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#bf9cd2', light: '#c076b6' },
        secondary: { main: '#620653', light: '#c076b6' },
        success: { main: '#10b981' },
        error: { main: '#ef4444', light: '#f87171' },
        text: { primary: '#574e6b', secondary: '#64748b' },
        background: { default: '#bdb3ba', paper: '#ffffff' },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Hzelvetica", "Arial", sans-serif',
    },
    shape: { borderRadius: 3 },
    components: {
        MuiButton: {
            styleOverrides: {
                root: { textTransform: 'none', fontWeight: 600, borderRadius: 2 },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: { backgroundImage: 'none' },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: { background: 'linear-gradient(135deg, #ad73b2 0%, #d381b9 100%)' },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&.Mui-focused fieldset': { borderColor: '#241d40' },
                    },
                },
            },
        },
    },
});