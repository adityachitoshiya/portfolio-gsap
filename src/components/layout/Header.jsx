import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Works', href: '#works' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center glass-holo px-6 py-3 transition-all duration-500 hover:shadow-[0_0_20px_rgba(145,94,255,0.2)]">
                <a href="#" className="text-2xl font-bold tracking-tighter font-orbitron text-white">
                    ADITYA<span className="text-neon-cyan drop-shadow-[0_0_5px_rgba(0,206,168,0.8)]">.DEV</span>
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-widest relative group font-space"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-cyan to-neon-violet transition-all duration-300 group-hover:w-full"></span>
                            <span className="absolute -inset-2 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-md -z-0"></span>
                        </a>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden text-white hover:text-neon-cyan transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation Overlay */}
            {isOpen && (
                <div className="absolute top-20 left-0 w-full px-6 md:hidden z-50">
                    <div className="glass-holo flex flex-col items-center gap-6 py-8 border-t border-white/10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-medium text-gray-300 hover:text-neon-cyan transition-colors uppercase tracking-widest font-space"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
