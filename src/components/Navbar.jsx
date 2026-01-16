import React from 'react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';


const Navbar = () => {
    const[isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = [
        { name: 'Home', href: '#' },
        { name: 'Sobre', href: '#about' },
        { name: 'Serviços', href: '#services' },
        { name: 'Contato', href: '#contact' }
    ];

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setIsMenuOpen(false);

        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const element = document.querySelector(href);
            if (element) {
                const navbarHeight = 80; // Approximate navbar height
                const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - navbarHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };
   return (
    <nav className="fixed w-full bg-gray-50 top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-3 md:py-4 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center text-xl sm:text-2xl font-bold text-gray-900 underline decoration-4 decoration-purple-500">
                <span>
                    216
                    <span className="text-purple-500 underline decoration-4 decoration-black"> 
                        Saint
                    </span>
                </span>
            </div>

            {/* Links */}
            <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-gray-700 font-medium">
                {navItems.map(({name, href}) => (
                    <li key={name}>
                        <a
                        href={href}
                        onClick={(e) => handleNavClick(e, href)}
                        className="hover:text-pink-500 transition-colors duration-300 cursor-pointer">
                    {name}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Button */}
            <div className="hidden md:block">
                <button 
                className="px-4 py-2 sm:px-5 sm:py-2 rounded-lg sm:round-xl bg-purple-500 text-white font-medium hover:bg-pink-500 transition-colors duration-300 cursor-pointer">
                    console.log('Start')
                </button>
            </div>
            {/* Menu */}
            <div className="md:hidden">
                <button onClick={toggleMenu}
                className="p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500">
                    {isMenuOpen ? (
                        <X className="w-6 h-6 text-gray-700" />
                    ) : (
                        <Menu className="w-6 h-6 text-gray-700" />
                    )}
                </button>
            </div>
        </div>
        {isMenuOpen && (
            <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
                <div className="px-4 py-3 space-y-3">
                    {navItems.map(({name, href}) => (
                        <a
                            key={name}
                            href={href}
                            className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-lg hover:text-pink-500 transition-colors"
                            onClick={(e) => handleNavClick(e, href)}
                        >
                            {name}
                        </a>
                    ))}
                    <div className="pt-2">
                        <button className="w-full py-2 rounded-lg bg-purple-500 text-white font-medium hover:bg-pink-500 transition-colors duration-300 cursor-pointer">
                            console.log('Start')
                        </button>
                    </div>
                </div>
            </div>


        )}
    </nav>
  )
}

export default Navbar