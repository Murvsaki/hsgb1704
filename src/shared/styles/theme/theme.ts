import { createTheme } from "@mui/material";

export const appTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#050505",
      paper: "#0b0b0b",
    },
    primary: {
      main: "#8098f0",
    },
  },
  typography: {
    fontFamily:
      "Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
  },
});
