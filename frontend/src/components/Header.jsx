import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function Header({ navLinks }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const defaultLinks = [
    { label: 'Home', route: '/' },
    { label: 'Menu', route: '/menu' },
    { label: 'About', route: '/about' },
    { label: 'Reserve', route: '/reservation' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Testimonials', route: '/testimonials' },
  ];

  const links = navLinks || defaultLinks;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out font-['Inter',sans-serif] ${
        isScrolled
          ? 'py-3 bg-[#224E73]/70 backdrop-blur-xl shadow-[0_8px_32px_rgba(34,78,115,0.3)]'
          : 'py-5 bg-[#224E73]/40 backdrop-blur-md'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 max-w-[1440px]">
        <nav className="flex items-center justify-between">
          <Link
            to="/"
            className="relative group"
          >
            <span className="font-['Playfair_Display',serif] text-2xl md:text-3xl font-bold text-[#EFF7FA] tracking-tight transition-all duration-300 group-hover:text-[#CBF2FF]">
              Azure Catch
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] transition-all duration-300 group-hover:w-full rounded-full" />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.route}
                to={link.route}
                className={({ isActive }) =>
                  `relative px-5 py-2.5 rounded-3xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-[#224E73] bg-[#EFF7FA]/90 shadow-[0_4px_16px_rgba(109,213,237,0.3)]'
                      : 'text-[#EFF7FA] hover:text-[#CBF2FF] hover:bg-[#EFF7FA]/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/reservation"
              className="group relative px-6 py-2.5 rounded-3xl bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] text-[#224E73] font-semibold text-sm transition-all duration-300 hover:shadow-[0_8px_24px_rgba(109,213,237,0.4)] hover:scale-105 active:scale-95 overflow-hidden"
            >
              <span className="relative z-10">Book a Table</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#CBF2FF] to-[#6DD5ED] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>

          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2.5 rounded-3xl bg-[#EFF7FA]/10 backdrop-blur-sm text-[#EFF7FA] hover:bg-[#EFF7FA]/20 hover:text-[#CBF2FF] transition-all duration-300 active:scale-95"
            aria-label="Toggle menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </nav>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
            isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          <div className="bg-[#224E73]/60 backdrop-blur-xl rounded-3xl p-4 shadow-[0_8px_32px_rgba(34,78,115,0.4)] border border-[#6DD5ED]/20">
            <div className="flex flex-col gap-2">
              {links.map((link, index) => (
                <NavLink
                  key={link.route}
                  to={link.route}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-[#224E73] bg-[#EFF7FA]/90 shadow-[0_4px_16px_rgba(109,213,237,0.3)]'
                        : 'text-[#EFF7FA] hover:text-[#CBF2FF] hover:bg-[#EFF7FA]/10'
                    }`
                  }
                  style={{
                    transitionDelay: `${index * 50}ms`,
                  }}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/reservation"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#6DD5ED] to-[#CBF2FF] text-[#224E73] font-semibold text-center transition-all duration-300 hover:shadow-[0_8px_24px_rgba(109,213,237,0.4)] active:scale-95"
              >
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#6DD5ED]/20 blur-3xl transition-all duration-700 ${
            isScrolled ? 'opacity-60 scale-110' : 'opacity-30 scale-100'
          }`}
        />
        <div
          className={`absolute -top-10 left-1/4 w-32 h-32 rounded-full bg-[#CBF2FF]/15 blur-2xl transition-all duration-700 delay-100 ${
            isScrolled ? 'opacity-50 scale-105' : 'opacity-20 scale-100'
          }`}
        />
      </div>
    </header>
  );
}

export default Header;
