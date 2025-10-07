import { useThemeContext } from "@/context/ThemeProvider";

export function useTheme() {
  const { theme, setTheme, toggleTheme } = useThemeContext();

  return { theme, setTheme, toggleTheme };
}
