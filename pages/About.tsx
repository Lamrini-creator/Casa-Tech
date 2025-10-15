
import React from 'react';
import { motion } from 'framer-motion';
import { Building, Users, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-28 min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center"
        >
          <h1 className="text-4xl font-extrabold mb-4">Qui Sommes-Nous ?</h1>
          <p className="text-slate-300 max-w-3xl mx-auto">
            Casa Tech, bien plus qu'une simple boutique. Nous sommes votre partenaire technologique au cœur de Casablanca.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <img src="https://images.unsplash.com/photo-1574958269340-fa927503f3dd?q=80&w=600&auto=format&fit=crop" alt="Intérieur du magasin Casa Tech" className="rounded-xl shadow-2xl shadow-blue-900/20" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Notre Histoire</h2>
            <p className="text-slate-300">
              Fondée il y a plusieurs années par des passionnés de technologie, Casa Tech est née d'une ambition simple : offrir aux Casablancais un accès privilégié au meilleur du matériel informatique, avec le conseil et le service que seule une expertise locale peut garantir.
            </p>
            <p className="text-slate-300">
              Nous avons grandi avec nos clients, en adaptant constamment notre offre pour répondre aux évolutions rapides du monde numérique. Aujourd'hui, nous sommes fiers d'être une référence pour les gamers, les créatifs et les professionnels de la région.
            </p>
          </motion.div>
        </div>

        <div className="mt-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-3xl font-bold text-center mb-12"
          >
            Nos Valeurs
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
              className="p-8 bg-slate-800/50 rounded-xl border border-white/10"
            >
              <div className="inline-block p-4 bg-blue-500/20 rounded-full mb-4">
                <Target size={32} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Qualité</h3>
              <p className="text-slate-400">Nous sélectionnons rigoureusement chaque produit pour garantir performance et fiabilité.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="p-8 bg-slate-800/50 rounded-xl border border-white/10"
            >
              <div className="inline-block p-4 bg-blue-500/20 rounded-full mb-4">
                <Users size={32} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Expertise</h3>
              <p className="text-slate-400">Notre équipe est composée d'experts prêts à vous conseiller pour trouver la solution parfaite.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
              className="p-8 bg-slate-800/50 rounded-xl border border-white/10"
            >
              <div className="inline-block p-4 bg-blue-500/20 rounded-full mb-4">
                <Building size={32} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Proximité</h3>
              <p className="text-slate-400">Ancrés à Casablanca, nous comprenons vos besoins et offrons un service après-vente réactif.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;