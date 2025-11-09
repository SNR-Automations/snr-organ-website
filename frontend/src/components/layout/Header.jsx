import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
    { name: 'Build Yours', path: '/build-yours' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-background/98 backdrop-blur-lg shadow-xl border-b border-primary/10' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center justify-center group">
              <div className="relative flex items-center justify-center">
                {/* Outer shining circle - broad glow */}
                <div className="absolute inset-0 w-24 h-24 rounded-full bg-gradient-to-r from-primary via-primary-glow to-primary opacity-30 blur-2xl animate-pulse group-hover:opacity-50 transition-opacity"></div>
                
                {/* Middle shining ring */}
                <div className="absolute inset-0 w-24 h-24 rounded-full border-2 border-primary/20 animate-ping"></div>
                
                {/* Logo container - FILLED COMPLETELY */}
                <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-muted/20 to-background border-2 border-primary flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-strong z-10 p-1">
                  <img
                    src="https://customer-assets.emergentagent.com/job_9f10ed26-d832-4e0e-83ab-d47fdb9dd326/artifacts/sqgye10g_snr%20logo%20png.jpg"
                    alt="SNR Automations"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-base font-medium transition-all duration-200 relative ${
                    isActive(link.path)
                      ? 'text-primary'
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6"
              >
                <Link to="/contact">Launch Now</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-foreground hover:text-primary transition-colors p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 space-y-2 animate-fade-in border-t border-border">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3 px-4">
                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                >
                  <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Launch Now</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
