import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { Category } from '../types';
import ProductCard from '../components/ProductCard';

const categories = ['Tous', ...Object.values(Category)];

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Tous') {
      return products;
    }
    return products.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="pt-28 min-h-screen">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold mb-4">Découvrez Nos Produits</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Explorez notre catalogue complet et trouvez l'équipement parfait pour vos besoins.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
