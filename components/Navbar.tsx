import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full px-6 md:px-16 py-6 md:py-8 flex justify-between items-center z-[1000] mix-blend-difference text-sage">
        <a href="#" className="font-display text-xl font-bold tracking-wider hover-trigger">
          AXIOM®
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-12 list-none">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative text-sm font-normal tracking-wide py-2 hover-trigger group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-sage transition-all duration-500 ease-expo group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-4 relative z-[1001] hover-trigger"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span className={`block w-7 h-[1px] bg-sage my-1.5 transition-all duration-400 ease-expo ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-7 h-[1px] bg-sage my-1.5 transition-all duration-400 ease-expo ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-dark z-[999] flex items-center justify-center transition-transform duration-700 ease-expo md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <ul className="flex flex-col gap-8 text-center">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="font-display text-4xl font-bold text-sage hover:text-white transition-colors hover-trigger"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;