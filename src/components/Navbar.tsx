import { Link } from "@tanstack/react-router";
import ModeToggle from "./ModeToggle";
import { Keyboard, BookOpen, Monitor } from "lucide-react";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { t } = useTranslation();

  return (
    <nav className="border-b hm-border hm-surface backdrop-blur-md">
      <div className="hm-container flex items-center justify-between h-16 px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Home">
          <Keyboard size={20} strokeWidth={1.3} />
          <span className="font-bold tracking-tight text-lg">{t('common.practice')}</span>
        </Link>
        <div className="hidden md:flex items-center gap-5">
          <Link to="/" className="text-sm font-medium hm-text hover:hm-text transition-colors">
            Practice
          </Link>
          <Link to="/lessons" className="text-sm font-medium hm-text hover:hm-text transition-colors">
            Lessons
          </Link>
          <Link to="/stats" className="text-sm font-medium hm-text hover:hm-text transition-colors">
            Statistics
          </Link>
          <Link to="/code" className="text-sm font-medium hm-text hover:hm-text transition-colors">
            Code
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/lessons" className="hm-btn-outline hidden sm:inline-block flex items-center whitespace-nowrap">
            <BookOpen size={16} strokeWidth={1.3} />
            <span className="ml-1.5">Lessons</span>
          </Link>
          <ModeToggle />
          <LanguageSwitcher />
          <button className="md:hidden p-2 hm-text-muted hover:hm-text transition-colors" aria-label="Open menu">
            <Monitor size={20} strokeWidth={1.3} />
          </button>
        </div>
      </div>
    </nav>
  );
}
