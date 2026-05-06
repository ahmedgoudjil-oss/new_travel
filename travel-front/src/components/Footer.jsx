import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Share2,      // Generic Social Icon
  Link as LinkIcon, // Generic Link Icon
  Globe,       // World/Internet Icon
  ArrowRight,
  Send         // Alternative for Mail/Social
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-20 pb-10 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section: Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 ocean-gradient rounded-xl flex items-center justify-center shadow-glow">
                <Globe className="text-white" size={22} />
              </div>
              <span className="font-display text-xl font-bold tracking-wide text-white">
                Algeria<span className="text-accent">Connect</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your premier distributed booking platform for exploring Algeria's cultural heritage. 
              Seamlessly connecting North, East, and South through unified technology.
            </p>
            
            {/* Social Media Icons - Using Safe, Generic Icons */}
            <div className="flex items-center gap-4 pt-2">
              {/* Facebook/Share -> Share2 */}
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Share2 size={18} />
              </a>
              {/* Twitter/X -> LinkIcon */}
              <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <LinkIcon size={18} />
              </a>
              {/* Instagram -> Globe */}
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Globe size={18} />
              </a>
              {/* LinkedIn -> Send */}
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-6 relative inline-block">
              Explore
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li>
                <Link to="/trips?region=North" className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2 group">
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  North Region (Algiers)
                </Link>
              </li>
              <li>
                <Link to="/trips?region=East" className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2 group">
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  East Region (Constantine)
                </Link>
              </li>
              <li>
                <Link to="/trips?region=South" className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2 group">
                  <ArrowRight size={14}
className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  South Region (Sahara)
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-gray-400 hover:text-accent transition-colors flex items-center gap-2 group">
                  <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  Book a Trip
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-6 relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Cultural Tours</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Hotel Booking</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Local Guides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Group Packages</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Visa Assistance</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-primary mt-1 shrink-0" />
                <span className="text-gray-400 text-sm">
                  123 Independence Avenue,<br />
                  Algiers, Algeria 16000
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-primary shrink-0" />
                <span className="text-gray-400 text-sm">+213 21 XX XX XX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="text-gray-400 text-sm">contact@algeriaconnect.dz</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright & Legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} AlgeriaConnect. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;