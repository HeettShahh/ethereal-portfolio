import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import { useTheme, themeConfig, ThemeName } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import EyeFollowCursor from '@/components/effects/EyeFollowCursor';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Hobbies', href: '#hobbies' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { theme, colorMode, setTheme, toggleColorMode } = useTheme();
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const isDarkOnly = themeConfig[theme].darkOnly;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Eyes */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#"
              className="text-xl font-bold text-gradient"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Portfolio
            </motion.a>
            <EyeFollowCursor size={18} />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          {/* Theme Controls */}
          <div className="hidden md:flex items-center gap-2">
            {/* Theme Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsThemeOpen(!isThemeOpen)}
                className="flex items-center gap-2"
              >
                <span>{themeConfig[theme].icon}</span>
                <span className="text-sm">{themeConfig[theme].name}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isThemeOpen ? 'rotate-180' : ''}`} />
              </Button>
              
              <AnimatePresence>
                {isThemeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 rounded-xl glass-strong border border-border/50 shadow-xl overflow-hidden"
                  >
                    {(Object.keys(themeConfig) as ThemeName[]).map((key) => (
                      <button
                        key={key}
                        onClick={() => {
                          setTheme(key);
                          setIsThemeOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-accent/50 transition-colors ${
                          theme === key ? 'bg-accent/30' : ''
                        }`}
                      >
                        <span className="text-lg">{themeConfig[key].icon}</span>
                        <div>
                          <div className="text-sm font-medium">{themeConfig[key].name}</div>
                          <div className="text-xs text-muted-foreground">{themeConfig[key].description}</div>
                        </div>
                        {themeConfig[key].darkOnly && (
                          <span className="ml-auto text-xs text-muted-foreground">Dark</span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleColorMode}
              disabled={isDarkOnly}
              className={isDarkOnly ? 'opacity-50 cursor-not-allowed' : ''}
            >
              <motion.div
                key={colorMode}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {colorMode === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </motion.div>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setIsMobileOpen(false)}
                    className="block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-lg transition-colors"
                  >
                    {item.name}
                  </motion.a>
                ))}
                
                <div className="pt-4 border-t border-border/50 flex items-center justify-between px-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Theme:</span>
                    <select
                      value={theme}
                      onChange={(e) => setTheme(e.target.value as ThemeName)}
                      className="bg-transparent text-sm font-medium focus:outline-none"
                    >
                      {(Object.keys(themeConfig) as ThemeName[]).map((key) => (
                        <option key={key} value={key}>
                          {themeConfig[key].icon} {themeConfig[key].name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleColorMode}
                    disabled={isDarkOnly}
                  >
                    {colorMode === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
