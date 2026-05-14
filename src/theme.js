import {createTheme} from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: '#027cff',
            light: '#1c89ff',
            white: '#fff',
            black: '#111',

        },
        success: {
            main: '#307e34',
            light: '#58a874',
            lime: '#bdeed5',
        },
        inprocess: {
            main: '#e39142',
            light: '#f8dfc5',
        },
        background: {
            default: '#ffffff',
        },
    },
    shape: {
        borderRadius: 4,
    },
    typography: {
        fontFamily: 'Poppins, sans-serif',
        h6: {
            fontWeight: 700,
            fontSize: '22px',
        },
    },


    components: {
        MuiTab: {
            styleOverrides: {
                root: () => ({
                    textTransform: 'none',
                    minHeight: '36px',
                    borderRadius: '18px',
                    fontWeight: 600,
                    fontSize: '13px',
                    marginRight: '8px',
                    border: '1px solid #e0e0e0',
                    transition: 'all 0.2s ease',

                    color: '#1877F2',

                    '&.Mui-selected': {
                        color: '#fff',
                    },
                }),
            },
        },
    },
})

export default theme;



