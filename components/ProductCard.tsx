
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="bg-slate-800/50 rounded-lg overflow-hidden border border-white/10 group transition-all duration-300 hover:border-blue-400/50 hover:shadow-2xl hover:shadow-blue-500/10"
    >
      <div className="relative overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2 truncate">{product.name}</h3>
        <p className="text-sm text-slate-400 mb-4">{product.category}</p>
        <div className="flex justify-between items-center">
          <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-silver to-white">
            {product.price.toLocaleString('fr-MA')} MAD
          </p>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-300 transform group-hover:scale-105">
            <ShoppingCart size={18} />
            <span className="text-sm font-medium">Acheter</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
