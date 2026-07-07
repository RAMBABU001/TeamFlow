import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "react-hot-toast";

import App from "./App";

import "./styles/global.css";

import { AuthProvider } from "./context/AuthContext";
import { ThemeContextProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(

  <React.StrictMode>

    <AuthProvider>

      <ThemeContextProvider>

        <Toaster position="top-right" />

        <App />

      </ThemeContextProvider>

    </AuthProvider>

  </React.StrictMode>

);