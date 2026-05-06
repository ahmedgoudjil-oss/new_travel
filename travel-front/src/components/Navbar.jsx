 import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      // If scrolled more than 50px, make background solid/glass
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Trips', path: '/trips' },
    { name: 'North', path: '/trips?region=North' },
    { name: 'East', path: '/trips?region=East' },
    { name: 'South', path: '/trips?region=South' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-accent/30 shadow-soft py-3' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
            scrolled ? 'ocean-gradient shadow-glow' : 'bg-white/20 backdrop-blur-sm border border-white/30'
          }`}>
            <Globe className={scrolled ? "text-white" : "text-white"} size={22} />
          </div>
          <span className={`font-display text-xl font-bold tracking-wide transition-colors duration-300 ${
            scrolled ? 'text-dark' : 'text-white drop-shadow-md'
          }`}>
            Algeria<span className={scrolled ? 'text-primary' : 'text-accent'}>Connect</span>
          </span>
        </Link>

        {/* Desktop Nav Links - BIG & BOLD */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => {
            const isActive = location.pathname === link.path.split('?')[0] && 
                             (link.name === 'Trips' || location.search.includes(link.path.split('=')[1]));
            
            return (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-lg font-semibold tracking-wide transition-all duration-300 relative group ${
                  scrolled 
                    ? (isActive ? 'text-primary' : 'text-gray-600 hover:text-primary') 
                    : (isActive ? 'text-accent' : 'text-white/90 hover:text-white')
                }`}
              >
                {link.name}
                {/* Underline Animation */}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                  scrolled ? 'bg-primary' : 'bg-accent'
                } ${isActive ? 'w-full' : ''}`}></span>
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <Link 
          to="/booking" 
          className={`hidden md:block px-6 py-3 rounded-full text-base font-bold transition-all duration-300 shadow-lg hover:scale-105 ${
            scrolled 
              ? 'bg-primary text-white hover:bg-secondary hover:shadow-glow' 
              : 'bg-white text-primary hover:bg-accent hover:text-dark'
          }`}
        >
          Book Now
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 transition-colors ${
            scrolled ? 'text-dark' : 'text-white'
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-accent/30 shadow-medium px-6 py-6 space-y-4 animate-fadeIn">
          {links.map(link => (
            <Link 
              key={link.path} 
              to={link.path}
              className="block text-lg font-semibold text-gray-600 hover:text-primary py-2 border-b border-gray-100 last:border-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/booking" 
            className="block w-full text-center bg-primary text-white px-5 py-3 rounded-full text-base font-bold hover:bg-secondary transition mt-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;