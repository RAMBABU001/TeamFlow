import { Box } from "@mui/material";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";

import { useThemeMode } from "../../context/ThemeContext";

function ThemeSwitch() {

  const { mode, toggleTheme } = useThemeMode();

  const isDark = mode === "dark";

  return (

    <Box
      onClick={toggleTheme}
      sx={{
        width: 82,
        height: 40,

        borderRadius: "999px",

        cursor: "pointer",

        position: "relative",

        overflow: "hidden",

        display: "flex",

        alignItems: "center",

        justifyContent: "space-between",

        px: 1,

        background: isDark
          ? "linear-gradient(135deg,#2563eb 0%,#1e40af 40%,#0f172a 100%)"
          : "linear-gradient(135deg,#FFD54F 0%,#FFB300 45%,#FF9800 100%)",

        boxShadow: isDark
          ? "0 10px 28px rgba(37,99,235,.35)"
          : "0 10px 28px rgba(255,179,0,.35)",

        transition:
          "background .45s cubic-bezier(.22,1,.36,1), box-shadow .45s",

        userSelect: "none",

        "&:hover": {
          transform: "scale(1.03)",
        },

        "&:active": {
          transform: "scale(.98)",
        },
      }}
    >

      <LightModeRoundedIcon
        sx={{
          zIndex: 2,
          color: "#fff",
          opacity: isDark ? .35 : 1,
          transition: ".35s",
          fontSize: 20,
        }}
      />

      <DarkModeRoundedIcon
        sx={{
          zIndex: 2,
          color: "#fff",
          opacity: isDark ? 1 : .35,
          transition: ".35s",
          fontSize: 20,
        }}
      />

      <Box
        sx={{
          position: "absolute",

          top: 4,

          left: isDark ? 42 : 4,

          width: 32,

          height: 32,

          borderRadius: "50%",

          background:
            "linear-gradient(145deg,#ffffff,#f3f4f6)",

          transition:
            "left .45s cubic-bezier(.22,1,.36,1), transform .25s ease, width .25s ease",

          boxShadow:
            "0 8px 22px rgba(0,0,0,.25)",

          "&:hover": {
            width: 34,
          },

          "&:active": {
            width: 38,
            transform: "scale(.95)",
          },
        }}
      />

    </Box>

  );

}

export default ThemeSwitch;