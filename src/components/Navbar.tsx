import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BarChart3 } from 'lucide-react';

const navLinks = [
  { label: 'Dashboard', href: '/' },
  { label: 'Games', href: '/games' },
  { label: 'Platforms', href: '/platforms' },
  { label: 'Analytics', href: '/analytics' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}>
        <div className="section-container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5">
            <BarChart3 size={22} className="text-cyan" strokeWidth={2.5} />
            <span className="font-body text-base font-bold tracking-tight text-white">
              Game<span className="text-cyan">Metrics</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`px-3.5 py-2 rounded-lg font-body text-[13px] font-medium transition-colors ${
                  location.pathname === link.href
                    ? 'text-cyan bg-cyan/10'
                    : 'text-gray-text hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-bg pt-16 lg:hidden">
          <div className="flex flex-col p-6 gap-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`px-4 py-3 rounded-lg font-body text-base font-medium transition-colors ${
                  location.pathname === link.href ? 'text-cyan bg-cyan/10' : 'text-gray-text'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
