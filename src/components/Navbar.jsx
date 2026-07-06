import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = [
  { label: 'വിഭവങ്ങൾ', href: '#dishes' },
  { label: 'ഞങ്ങൾ', href: '#why-us' },
  { label: 'ഗാലറി', href: '#gallery' },
  { label: 'അഭിപ്രായങ്ങൾ', href: '#reviews' },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > window.innerHeight * 0.9);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-leaf-dark/90 backdrop-blur-md border-b border-kerala-yellow/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <a href="#top" className="font-malayalam text-2xl text-cream">
          ചോറും <span className="text-kerala-yellow">മീനും</span>
        </a>
        <ul className="hidden md:flex items-center gap-9 font-body text-sm text-cream/85">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-kerala-yellow transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="font-body text-sm font-medium border border-kerala-yellow/70 text-kerala-yellow px-5 py-2.5 rounded-full hover:bg-kerala-yellow hover:text-leaf-dark transition-colors duration-300"
        >
          ഓർഡർ ചെയ്യൂ
        </a>
      </nav>
    </motion.header>
  );
}
