import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { type } from '../styles/typography';
import NousnaLogo from '../assets/nousna-logo.svg';
import { isUK } from '../config/region';
import { ukNav } from '../uk/copy/nav';

const usNav = {
  links: [
    { name: 'Features', href: '/features', isRoute: true },
    { name: 'Product', href: '/product', isRoute: true },
    { name: 'Demo Videos', href: '/demo-videos', isRoute: true },
    { name: 'About', href: '/about', isRoute: true },
  ],
  cta: 'Request access →',
};

const nav = isUK ? ukNav : usNav;

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const location = useLocation();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // When on other pages, let the <Link to="/"> handle navigation naturally
  };

  const navLinks = nav.links;

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-24 py-6",
        isScrolled ? "bg-nousna-white/90 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm" : "bg-transparent"
      )}
    >
      <div className={cn(isUK ? 'max-w-6xl' : 'max-w-7xl', 'mx-auto flex items-center justify-between')}>
        <Link to="/" onClick={handleLogoClick} className="flex items-center">
          {/* The logo SVG has ~25px of empty space on its left at h-16 */}
          <img src={NousnaLogo} alt="Nousna" className={cn('h-16', isUK && '-ml-[25px]')} />
        </Link>

        {/* Desktop Links */}
        <div className={cn('hidden items-center space-x-10', isUK ? 'min-[1100px]:flex' : 'md:flex')}>
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                className={`${type.body} font-medium text-nousna-graphite hover:text-nousna-blue transition-colors`}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className={`${type.body} font-medium text-nousna-graphite hover:text-nousna-blue transition-colors`}
              >
                {link.name}
              </a>
            )
          )}
          <Link to="/contact" className={`px-6 py-3 bg-nousna-blue text-white ${type.body} font-semibold rounded-lg hover:bg-slate-800 transition-colors`}>
            {nav.cta}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={cn('p-2 text-nousna-graphite', isUK ? 'min-[1100px]:hidden' : 'md:hidden')}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className={cn(isUK ? 'min-[1100px]:hidden' : 'md:hidden', 'absolute top-full left-0 right-0 bg-white border-b border-slate-200 px-6 md:px-24 py-6 space-y-4 flex flex-col shadow-xl')}>
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.name}
                to={link.href}
                className={`${type.subheading} font-medium text-nousna-graphite`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className={`${type.subheading} font-medium text-nousna-graphite`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            )
          )}
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={`w-full py-4 bg-nousna-blue text-white ${type.body} font-semibold rounded-lg text-center`}>
            {nav.cta}
          </Link>
        </div>
      )}
    </nav>
  );
};
