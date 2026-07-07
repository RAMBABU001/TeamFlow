import { createTheme } from "@mui/material/styles";

export const getAppTheme = (
  mode
) => {

  return createTheme({

    palette: {

      mode,

      primary: {

        main:
          mode === "dark"
            ? "#3b82f6"
            : "#2563eb",

      },

      background: {

        default:
          mode === "dark"
            ? "#0f172a"
            : "#f8fafc",

        paper:
          mode === "dark"
            ? "#111827"
            : "#ffffff",

      },

      text: {

        primary:
          mode === "dark"
            ? "#ffffff"
            : "#111827",

      },

    },

    shape: {

      borderRadius: 16,

    },

    typography: {

      fontFamily:
        "Poppins, sans-serif",

    },

  });

};