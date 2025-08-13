import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const headerVariants = {
    initial: { backgroundColor: 'rgba(255, 255, 255, 0)', boxShadow: 'none' },
    scrolled: { 
      backgroundColor: 'rgba(255, 255, 255, 0.9)', 
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
    }
  };

  const navItems = [
    { title: 'Accueil', href: '#' },
    { title: 'Fonctionnalités', href: '#features' },
    { title: 'Démo IA', href: '#demo' },
    { title: 'Tarifs', href: '#pricing' },
    { title: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 py-3 px-4 md:px-6 transition-all duration-300"
      initial="initial"
      animate={scrolled ? 'scrolled' : 'initial'}
      variants={headerVariants}
    >
      <div className="container mx-auto flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FaHome className="text-[#007BFF] text-3xl mr-2" />
          <span className="text-xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
            ImmobilierAI
          </span>
        </motion.div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-gray-800 hover:text-[#007BFF] transition-colors font-medium relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              whileHover={{ scale: 1.05 }}
            >
              {item.title}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#007BFF] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </nav>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-800 focus:outline-none"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg py-4 px-6 md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-800 hover:text-[#007BFF] transition-colors font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
        
        <motion.button 
          className="hidden md:block bg-gradient-to-r from-[#007BFF] to-[#40E0D0] hover:opacity-90 text-white px-4 py-2 rounded-lg font-medium shadow-md transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          Essayer gratuitement
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
