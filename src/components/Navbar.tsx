import React from 'react';
import { Menu, X, Globe, Moon, Sun, ShieldAlert, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  language: 'en' | 'es' | 'de';
  setLanguage: (lang: 'en' | 'es' | 'de') => void;
  user: User | null;
  onLogout: () => void;
  onOpenAuth: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  language,
  setLanguage,
  user,
  onLogout,
  onOpenAuth
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = React.useState(false);

  const navItems = [
    { id: 'home', label: { en: 'Home', es: 'Inicio', de: 'Startseite' } },
    { id: 'about', label: { en: 'About Us', es: 'Sobre Nosotros', de: 'Über Uns' } },
    { id: 'services', label: { en: 'Services', es: 'Servicios', de: 'Dienstleistungen' } },
    { id: 'tracking', label: { en: 'Tracking', es: 'Rastreo', de: 'Verfolgung' } },
    { id: 'quote', label: { en: 'Request Quote', es: 'Cotización', de: 'Angebot' } },
    { id: 'fleet', label: { en: 'Fleet', es: 'Flota', de: 'Flotte' } },
    { id: 'careers', label: { en: 'Careers', es: 'Carreras', de: 'Karriere' } },
    { id: 'blog', label: { en: 'Blog', es: 'Blog', de: 'Blog' } },
    { id: 'contact', label: { en: 'Contact', es: 'Contacto', de: 'Kontakt' } }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  const currentLabels = {
    logout: { en: 'Sign Out', es: 'Cerrar Sesión', de: 'Abmelden' },
    login: { en: 'Sign In / Register', es: 'Conectarse', de: 'Anmelden' },
    adminBadge: { en: 'Ops Dashboard', es: 'Dashboard Ops', de: 'Ops Dashboard' },
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-950/95 backdrop-blur shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="relative flex items-center justify-center w-11 h-11 bg-gradient-to-br from-blue-700 to-blue-500 rounded-xl shadow-md overflow-hidden">
              <span className="text-white font-extrabold text-xl tracking-tight">S</span>
              <div className="absolute right-0 bottom-0 w-3.5 h-3.5 bg-orange-500 rounded-tl-lg" />
            </div>
            <div>
              <div className="flex items-baseline font-black text-2xl tracking-tight text-gray-900 dark:text-white">
                <span>Swift</span>
                <span className="text-orange-500">Logix</span>
              </div>
              <span className="text-[9px] uppercase font-bold tracking-widest text-gray-400 block -mt-1">
                Global Operations
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-900'
                }`}
              >
                {item.label[language]}
              </button>
            ))}

            {/* Separator */}
            <div className="w-px bg-gray-200 dark:bg-gray-800 self-stretch my-4 mx-2" />

            {/* Admin Hub Shortcut */}
            <button
              onClick={() => handleNavClick('admin')}
              className={`px-3 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 border-b-2 border-orange-500'
                  : 'text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/20'
              }`}
            >
              <ShieldAlert size={15} />
              <span>{currentLabels.adminBadge[language]}</span>
            </button>
          </nav>

          {/* Utility Tools & User Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-700 transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-700 flex items-center space-x-1.5 transition"
              >
                <Globe size={18} />
                <span className="text-xs uppercase font-bold">{language}</span>
              </button>

              {showLanguageDropdown && (
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-900 shadow-xl rounded-xl border border-gray-100 dark:border-gray-800 py-1.5 z-50 text-gray-800 dark:text-gray-200">
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setShowLanguageDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-semibold flex items-center justify-between"
                  >
                    <span>English</span>
                    {language === 'en' && <span className="w-2 h-2 bg-orange-500 rounded-full" />}
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('es');
                      setShowLanguageDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-semibold flex items-center justify-between"
                  >
                    <span>Español</span>
                    {language === 'es' && <span className="w-2 h-2 bg-orange-500 rounded-full" />}
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('de');
                      setShowLanguageDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-xs font-semibold flex items-center justify-between"
                  >
                    <span>Deutsch</span>
                    {language === 'de' && <span className="w-2 h-2 bg-orange-500 rounded-full" />}
                  </button>
                </div>
              )}
            </div>

            {/* Auth Block */}
            {user ? (
              <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-900 rounded-xl p-1.5 pr-3 pl-3 border border-gray-200/50 dark:border-gray-800">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-black text-gray-800 dark:text-gray-100 max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-gray-400 capitalize -mt-0.5 font-semibold">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-xs font-bold text-red-500 hover:text-red-600 bg-red-50 dark:bg-red-950/20 px-2.5 py-1.5 rounded-lg transition"
                >
                  {currentLabels.logout[language]}
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-4 py-2.5 text-sm font-bold text-white bg-blue-600 dark:bg-blue-500 rounded-xl hover:bg-blue-700 hover:shadow-md transition-all duration-200 flex items-center gap-2"
              >
                <UserIcon size={16} />
                <span>{currentLabels.login[language]}</span>
              </button>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden block bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 px-4 pt-3 pb-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold flex items-center justify-between ${
                activeTab === item.id
                  ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600 dark:border-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50'
              }`}
            >
              <span>{item.label[language]}</span>
            </button>
          ))}

          {/* Admin shortcut */}
          <button
            onClick={() => handleNavClick('admin')}
            className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold flex items-center gap-2 ${
              activeTab === 'admin'
                ? 'bg-orange-50 dark:bg-orange-950/35 text-orange-600 dark:text-orange-400 border-l-4 border-orange-500'
                : 'text-orange-600 dark:text-orange-400 hover:bg-orange-50'
            }`}
          >
            <ShieldAlert size={18} />
            <span>{currentLabels.adminBadge[language]}</span>
          </button>

          <div className="pt-3 border-t border-gray-200 dark:border-gray-800 flex flex-col space-y-3">
            {/* Mobile Language Selector */}
            <div className="flex items-center justify-around bg-gray-50 dark:bg-gray-900 p-2 rounded-xl">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                  language === 'en' ? 'bg-orange-500 text-white' : 'text-gray-500'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                  language === 'es' ? 'bg-orange-500 text-white' : 'text-gray-500'
                }`}
              >
                ES
              </button>
              <button
                onClick={() => setLanguage('de')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black ${
                  language === 'de' ? 'bg-orange-500 text-white' : 'text-gray-500'
                }`}
              >
                DE
              </button>
            </div>

            {/* Mobile Auth button */}
            {user ? (
              <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-between border border-gray-200 dark:border-gray-800">
                <div>
                  <div className="text-sm font-black text-gray-900 dark:text-white">{user.name}</div>
                  <div className="text-xs text-gray-400 capitalize">{user.role}</div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="text-xs font-bold text-red-500 hover:text-red-600 bg-red-50 dark:bg-red-950/20 px-3 py-2 rounded-xl"
                >
                  {currentLabels.logout[language]}
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setIsOpen(false);
                }}
                className="w-full text-center py-3 text-sm font-black text-white bg-blue-600 rounded-xl"
              >
                {currentLabels.login[language]}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
