import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { MenuIcon } from './icons/MenuIcon';
import { CloseIcon } from './icons/CloseIcon';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { href: '#inicio', label: 'Início' },
    { href: '#localizacao', label: 'Localização' },
    { href: '#contato', label: 'Contato' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isOpen ? 'bg-black/50 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#inicio" aria-label="Voltar ao início">
          <Logo className="w-28 sm:w-32" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-lg font-semibold text-white hover:text-amber-400 transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none" aria-label="Abrir menu">
            <MenuIcon className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/80 backdrop-blur-lg z-40 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)}>
        <div className={`fixed top-0 right-0 h-full w-2/3 max-w-sm bg-gray-900/90 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-end p-6">
              <button onClick={() => setIsOpen(false)} className="text-white focus:outline-none" aria-label="Fechar menu">
                  <CloseIcon className="w-8 h-8"/>
              </button>
          </div>
          <div className="flex flex-col items-center justify-center h-full -mt-16">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={handleLinkClick} className="text-2xl font-bold text-white hover:text-amber-400 py-4 transition-colors duration-300">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};