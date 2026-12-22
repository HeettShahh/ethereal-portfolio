import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, ChevronDown, Download } from 'lucide-react';
import { useTheme, themeConfig, ThemeName } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from '@/components/ui/dropdown-menu';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { RESUME_URL } from '@/data/profile';

const navItems = [
  { name: 'About', href: '/#about' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Education', href: '/#education' },
  { name: 'Contact', href: '/#contact' },
  { name: 'Lab', href: '/lab' },
];

export default function Navbar() {
  const { theme, colorMode, setTheme, toggleColorMode } = useTheme();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const isDarkOnly = themeConfig[theme].darkOnly;
  useEffect(() => {
    if (!location.hash) {
      if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const element = document.getElementById(location.hash.slice(1));
    element?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  }, [location.hash, location.pathname]);

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 supports-[backdrop-filter]:bg-background/85 supports-[backdrop-filter]:backdrop-blur-md">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <div className="container mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="shrink-0 text-lg font-semibold tracking-tight">Heet Shah<span className="text-accent">.</span></Link>
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map(item => <Link key={item.name} to={item.href} className="rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{item.name}</Link>)}
          </div>
          <div className="hidden items-center gap-1 lg:flex">
            <Button asChild size="sm" variant="outline"><a href={RESUME_URL} download="Heet_Shah_Resume.pdf"><Download className="mr-1 h-3.5 w-3.5" /> Resume</a></Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" size="sm" aria-label="Choose theme"><span className="h-1.5 w-1.5 rounded-full bg-accent" /><span>{themeConfig[theme].name}</span><ChevronDown className="h-3.5 w-3.5" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 rounded-xl p-2">
                <DropdownMenuRadioGroup value={theme} onValueChange={value => setTheme(value as ThemeName)}>
                  {(Object.keys(themeConfig) as ThemeName[]).map(key => <DropdownMenuRadioItem key={key} value={key} className="rounded-lg py-3 focus:bg-secondary focus:text-secondary-foreground"><div><div className="font-medium">{themeConfig[key].name}</div><div className="text-xs text-muted-foreground">{themeConfig[key].description}</div></div></DropdownMenuRadioItem>)}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost" size="icon" aria-label={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleColorMode} disabled={isDarkOnly}>{colorMode === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</Button>
          </div>
          <Button variant="ghost" size="icon" aria-label={isMobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMobileOpen} aria-controls="mobile-navigation" className="lg:hidden" onClick={() => setIsMobileOpen(!isMobileOpen)}>{isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</Button>
        </div>
        {isMobileOpen && <div id="mobile-navigation" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border pb-5 pt-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1">{navItems.map(item => <Link key={item.name} to={item.href} onClick={() => setIsMobileOpen(false)} className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">{item.name}</Link>)}</div>
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
            <Select value={theme} onValueChange={value => setTheme(value as ThemeName)}><SelectTrigger aria-label="Choose theme" className="flex-1"><SelectValue /></SelectTrigger><SelectContent>{(Object.keys(themeConfig) as ThemeName[]).map(key => <SelectItem key={key} value={key}>{themeConfig[key].name}</SelectItem>)}</SelectContent></Select>
            <Button variant="outline" size="icon" aria-label={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleColorMode} disabled={isDarkOnly}>{colorMode === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</Button>
            <Button asChild variant="outline"><a href={RESUME_URL} download="Heet_Shah_Resume.pdf">Resume</a></Button>
          </div>
        </div>}
      </div>
    </nav>
  );
}
