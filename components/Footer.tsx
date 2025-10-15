
import React from 'react';
import { Github, Twitter, Linkedin, Laptop } from 'lucide-react';

const socialLinks = [
  { icon: <Twitter />, href: '#' },
  { icon: <Linkedin />, href: '#' },
  { icon: <Github />, href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950/50 border-t border-white/10 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-4">
               <Laptop className="text-blue-400" size={28} />
               <span className="text-2xl font-bold text-white">Casa Tech</span>
            </div>
            <p className="text-slate-400 text-center md:text-left">Votre partenaire tech de confiance à Casablanca.</p>
          </div>
          
          <div className="text-center md:text-left">
            <h3 className="font-bold text-white text-lg mb-4">Contact</h3>
            <p className="text-slate-400">123 Rue de la Technologie, Casablanca</p>
            <p className="text-slate-400">contact@casatech.ma</p>
            <p className="text-slate-400">+212 5 22 33 44 55</p>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-bold text-white text-lg mb-4">Suivez-nous</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-slate-400 hover:text-blue-400 transition-colors duration-300">
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Casa Tech. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;