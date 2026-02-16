import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative z-10 w-full py-8 mt-20 border-t border-white/5 bg-space-black/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-500 text-xs font-space tracking-wider">
                    &copy; {new Date().getFullYear()} ADITYA CHITOSHIYA <span className="text-neon-violet mx-2">|</span> ALL RIGHTS RESERVED
                </p>

                <div className="flex gap-6">
                    <a href="#" className="text-gray-500 hover:text-neon-cyan transition-all transform hover:scale-110 hover:shadow-[0_0_10px_rgba(0,206,168,0.5)] rounded-full p-1"><Github size={18} /></a>
                    <a href="#" className="text-gray-500 hover:text-neon-cyan transition-all transform hover:scale-110 hover:shadow-[0_0_10px_rgba(0,206,168,0.5)] rounded-full p-1"><Twitter size={18} /></a>
                    <a href="#" className="text-gray-500 hover:text-neon-cyan transition-all transform hover:scale-110 hover:shadow-[0_0_10px_rgba(0,206,168,0.5)] rounded-full p-1"><Linkedin size={18} /></a>
                    <a href="#" className="text-gray-500 hover:text-neon-cyan transition-all transform hover:scale-110 hover:shadow-[0_0_10px_rgba(0,206,168,0.5)] rounded-full p-1"><Mail size={18} /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
