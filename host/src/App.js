import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme, CssBaseline, Button } from "@mui/material";
// import RemoteButton from "remoteApp/RemoteButton";
import RemoteWrapper from "./RemoteWrapper";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#ff4081",
    },
  },
});

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <div style={{ padding: 20 }}>
      <h1>Host App</h1>
      <Button variant="contained" color="primary">
        Host Button
      </Button>
      <br />
      <br />
      {/* <RemoteButton /> */}
      <RemoteWrapper />
    </div>
  </ThemeProvider>
);

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
