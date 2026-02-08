import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import LoginButton from '../auth/LoginButton';
import { useIsAdmin } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Menu, X, BookOpen } from 'lucide-react';
import { useState } from 'react';

export default function AppHeader() {
  const { data: isAdmin } = useIsAdmin();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthenticated = !!identity;

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/notes', label: 'Notes' },
    ...(isAuthenticated ? [{ to: '/upload', label: 'Upload' }] : []),
    ...(isAuthenticated ? [{ to: '/profile', label: 'Profile' }] : []),
    ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img 
              src="/assets/generated/logo-enginotes.dim_512x512.png" 
              alt="EngiNotes" 
              className="h-10 w-10 rounded-lg"
            />
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
              EngiNotes
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Button
                key={link.to}
                variant="ghost"
                size="sm"
                onClick={() => navigate({ to: link.to })}
              >
                {link.label}
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <LoginButton />
          
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Button
                key={link.to}
                variant="ghost"
                className="justify-start"
                onClick={() => {
                  navigate({ to: link.to });
                  setMobileMenuOpen(false);
                }}
              >
                {link.label}
              </Button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
