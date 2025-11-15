import { createContext, useMemo, useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

export const ThemeContext = createContext();

export default function ThemeProviderWrapper({ children }) {
  const [mode, setMode] = useState("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                background: {
                  default: "#e9f2ff",
                  paper: "#ffffff",
                },
                primary: { main: "#1976d2" },
                text: { primary: "#1e1e1e" },
              }
            : {
                background: {
                  default: "#0d1117",
                  paper: "#161b22",
                },
                primary: { main: "#58a6ff" },
                text: { primary: "#e6edf3" },
              }),
        },

        components: {
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: "16px",
                transition: "0.3s ease",
                backgroundColor:
                  mode === "light" ? "#ffffff" : "#1f2630",
                color: mode === "light" ? "#1e1e1e" : "#e6edf3",
              },
            },
          },

          MuiPaper: {
            styleOverrides: {
              root: {
                borderRadius: "16px",
                transition: "0.3s ease",
                backgroundColor:
                  mode === "light" ? "#ffffff" : "#1f2630",
                color: mode === "light" ? "#1e1e1e" : "#e6edf3",
              },
            },
          },

          MuiTextField: {
            styleOverrides: {
              root: {
                "& .MuiInputBase-root": {
                  backgroundColor:
                    mode === "light" ? "#ffffff" : "#1f2630",
                  color: mode === "light" ? "#1e1e1e" : "#e6edf3",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: mode === "light" ? "#1976d2" : "#3b434d",
                },
              },
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
