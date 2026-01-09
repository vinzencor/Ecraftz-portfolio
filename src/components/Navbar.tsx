import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isShrunk, setIsShrunk] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 80;
      setIsShrunk(scrolled);

      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / scrollHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-full h-1 bg-transparent z-50"
        style={{ transformOrigin: '0%' }}
      >
        <motion.div
          className="h-full"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #0b2e80, #1e4db8)',
            boxShadow: '0 0 10px rgba(11, 46, 128, 0.8)',
          }}
        />
      </motion.div>

      <motion.nav
        className="fixed top-6 left-1/2 -translate-x-1/2 z-40"
        onMouseEnter={() => isShrunk && setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <motion.div
          className="bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-200 overflow-hidden"
          animate={{
            width: isShrunk && !isExpanded ? 60 : 'auto',
            height: isShrunk && !isExpanded ? 60 : 'auto',
            padding: isShrunk && !isExpanded ? 0 : '16px 32px',
            gap: isShrunk && !isExpanded ? 0 : 32,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >

          <motion.div
            className="flex items-center"
            animate={{
              scale: isShrunk && !isExpanded ? 1 : 1,
            }}
          >
            {isShrunk && !isExpanded ? (
              <img
                src="/ecraftzmain (1).png"
                alt="Ecraftz"
                className="h-8 w-auto object-contain"
              />
            ) : (
              <img
                src="/ecraftzmain (1).png"
                alt="Ecraftz"
                className="h-10 w-auto object-contain"
              />
            )}
          </motion.div>

          <AnimatePresence>
            {(!isShrunk || isExpanded) && (
              <motion.div
                className="hidden md:flex items-center gap-6"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.3 }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-[#0b2e80] hover:text-[#1e4db8] transition-colors relative group"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1e4db8] group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            className="md:hidden text-[#0b2e80]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" />
            <div className="relative h-full flex flex-col items-center justify-center gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-medium text-[#0b2e80] hover:text-[#1e4db8] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
