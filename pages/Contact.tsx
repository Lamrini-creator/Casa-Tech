
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('Message envoyé ! Nous vous répondrons bientôt.');
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
  };

  return (
    <div className="pt-28 min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-extrabold mb-4">Contactez-Nous</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Une question ? Un projet ? N'hésitez pas à nous contacter. Notre équipe est à votre disposition.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="bg-slate-800/50 p-8 rounded-xl border border-white/10"
          >
            <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Nom</label>
                <input type="text" id="name" required className="w-full bg-slate-900/70 border border-white/10 rounded-md px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input type="email" id="email" required className="w-full bg-slate-900/70 border border-white/10 rounded-md px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea id="message" rows={5} required className="w-full bg-slate-900/70 border border-white/10 rounded-md px-4 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105">
                Envoyer
              </button>
            </form>
          </motion.div>
          
          {/* Info & Map */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.3 }}
            className="space-y-8"
          >
            <motion.div
              variants={itemVariants}
              className="bg-slate-800/50 p-8 rounded-xl border border-white/10 space-y-4"
            >
               <div className="flex items-center gap-4">
                  <Mail className="text-blue-400" size={24} />
                  <p className="text-slate-300">contact@casatech.ma</p>
               </div>
               <div className="flex items-center gap-4">
                  <Phone className="text-blue-400" size={24} />
                  <p className="text-slate-300">+212 5 22 33 44 55</p>
               </div>
               <div className="flex items-start gap-4">
                  <Clock className="text-blue-400 mt-1" size={24} />
                  <div>
                    <p className="text-slate-300 font-semibold">Horaires d'ouverture :</p>
                    <p className="text-slate-400">Lundi - Vendredi : 9h00 - 19h00</p>
                    <p className="text-slate-400">Samedi : 9h00 - 13h00</p>
                  </div>
               </div>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="rounded-xl overflow-hidden border border-white/10 h-80"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106376.55127111242!2d-7.694857416715694!3d33.57240323315904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca!5e0!3m2!1sfr!2sma!4v1684321098765"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte de Casablanca"
              ></iframe>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;