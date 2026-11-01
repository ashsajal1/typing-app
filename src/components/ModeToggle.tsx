import useThemeStore from '../store/themeStore';
import { MoonIcon, SunIcon } from 'lucide-react';

type ThemeStore = typeof useThemeStore;

declare global {
  interface Window {
    __MOCK_STORE__: ThemeStore;
  }
}

const ModeToggle = () => {
  // Use mock store in Storybook, real store otherwise
  const store = window.__MOCK_STORE__ || useThemeStore;
  const { currentTheme, toggleTheme } = store((state) => ({
    currentTheme: state.currentTheme,
    toggleTheme: state.toggleTheme,
  }));

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle"
      title="Toggle dark/light mode"
      aria-label={currentTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {currentTheme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};

export default ModeToggle;
