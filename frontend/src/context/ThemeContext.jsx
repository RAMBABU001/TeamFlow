import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ThemeProvider,
  CssBaseline,
} from "@mui/material";

import { getAppTheme } from "../theme/theme";

import {
  getTheme,
  updateTheme,
} from "../api/themeApi";

const ThemeContext =
  createContext();

export const useThemeMode =
  () =>
    useContext(ThemeContext);

export function ThemeContextProvider({
  children,
}) {

  const [mode, setMode] =
    useState("dark");

  useEffect(() => {

    loadTheme();

  }, []);

  const loadTheme =
    async () => {

      try {

        const data =
          await getTheme();

        setMode(data.theme);

      } catch (err) {

        console.log(err);

      }

    };

  const toggleTheme =
    async () => {

      const newTheme =
        mode === "dark"
          ? "light"
          : "dark";

      setMode(newTheme);

      try {

        await updateTheme(
          newTheme
        );

      } catch (err) {

        console.log(err);

      }

    };

  const theme =
    useMemo(
      () =>
        getAppTheme(mode),
      [mode]
    );

  return (

    <ThemeContext.Provider
      value={{
        mode,
        toggleTheme,
      }}
    >

      <ThemeProvider
        theme={theme}
      >

        <CssBaseline />

        {children}

      </ThemeProvider>

    </ThemeContext.Provider>

  );

}