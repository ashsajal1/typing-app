import useThemeStore, { themes } from '../store/themeStore';
import { MoonIcon, SunIcon, PaletteIcon } from 'lucide-react';

type ThemeStore = typeof useThemeStore;

declare global {
  interface Window {
    __MOCK_STORE__: ThemeStore;
  }
}

const ModeToggle = () => {
  // Use mock store in Storybook, real store otherwise
  const store = window.__MOCK_STORE__ || useThemeStore;
  const { currentTheme, setTheme, toggleTheme } = store((state) => ({
    currentTheme: state.currentTheme,
    setTheme: state.setTheme,
    toggleTheme: state.toggleTheme,
  }));

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleTheme}
        className="btn btn-ghost btn-circle"
        title="Toggle dark/light mode"
      >
        {currentTheme === "dark" ? <SunIcon /> : <MoonIcon />}
      </button>
      
      <div className="dropdown dropdown-end relative" tabIndex={0} role="menu">
        <button className="btn btn-ghost btn-circle" title="Select theme" aria-haspopup="true" aria-expanded="false">
          <PaletteIcon />
        </button>
        <ul className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-52 max-h-96 overflow-y-auto z-50 mt-1 min-w-[12rem]">
          {themes.map((theme) => (
            <li key={theme} role="none">
              <button
                onClick={() => {
                  document.documentElement.setAttribute('data-theme', theme);
                  setTheme(theme);
                }}
                role="menuitem"
                className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg ${currentTheme === theme ? 'bg-primary/10 text-primary' : 'hover:bg-base-200'}`}
              >
                <span className="capitalize truncate">{theme}</span>
                {currentTheme === theme && (
                  <span className="ml-auto text-primary">✓</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ModeToggle;
