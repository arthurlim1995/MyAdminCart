import { createTheme } from "@mui/material/styles";

const mainTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#d92cf3",
    },
    background: {
      default: "#0B0D14",
      paper: "#12151F",
    },
  },
  typography: {
    fontFamily: '"DM Sans", "Helvetica Neue", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.5px",
    },
    body2: {
      letterSpacing: "0.01em",
    },
  },
});

export default mainTheme;
