
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  linkTo: string;
}

const cardVariants = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8
    }
  }
};

const CategoryCard: React.FC<CategoryCardProps> = ({ icon, title, description, linkTo }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="p-8 bg-slate-800/50 rounded-xl border border-white/10 backdrop-blur-sm group hover:-translate-y-2 transition-transform duration-300"
    >
      <div className="text-blue-400 mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 mb-6">{description}</p>
      <Link to={linkTo} className="inline-flex items-center gap-2 text-blue-400 font-semibold group-hover:text-blue-300 transition-colors duration-300">
        Explorer <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
