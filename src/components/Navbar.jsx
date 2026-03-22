import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();

  const links = [
    { name: 'Apply Loan', path: '/apply' },
    { name: 'Check Status', path: '/status' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-navy-900/90 backdrop-blur-md border-b border-navy-800/50 shadow-lg">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg shadow-gold-500/20 group-hover:shadow-gold-500/40 transition-all duration-300">
            <span className="text-navy-900 font-bold text-xl">L</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-gold-600 tracking-wide">
            Lumina
          </span>
        </Link>
        <div className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-medium transition-colors hover:text-gold-400 ${
                location.pathname.startsWith(link.path) ? 'text-gold-500' : 'text-gray-300'
              }`}
            >
              {link.name}
              {location.pathname.startsWith(link.path) && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-7 left-0 right-0 h-0.5 bg-gold-500 shadow-[0_0_8px_rgba(212,168,67,0.8)]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <Link
            to="/login"
            className="ml-4 px-6 py-2.5 rounded-full bg-navy-800 border border-gold-500/30 text-gold-500 font-medium text-sm hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 shadow-[0_0_15px_rgba(212,168,67,0.1)] hover:shadow-[0_0_20px_rgba(212,168,67,0.3)] hover:-translate-y-0.5"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;