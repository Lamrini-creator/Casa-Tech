import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, Cpu, Headset, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

const promotions = [
  {
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1600&auto=format&fit=crop',
    title: 'Nouveaux Arrivages',
    subtitle: 'Découvrez les derniers PC portables ultra-performants.'
  },
  {
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1600&auto=format&fit=crop',
    title: 'Setup de Rêve',
    subtitle: 'Composez votre configuration idéale avec nos composants de pointe.'
  },
  {
    image: 'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?q=80&w=1600&auto=format&fit=crop',
    title: 'Offres Spéciales Accessoires',
    subtitle: 'Jusqu\'à -30% sur une sélection de claviers, souris et casques.'
  }
];

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
};

const Home: React.FC = () => {
  const bestSellers = products.slice(0, 4);
  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };
  
  const imageIndex = ((page % promotions.length) + promotions.length) % promotions.length;

  useEffect(() => {
    const interval = setInterval(() => {
        paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [page]);


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center py-20 -mt-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605496036430-a0545a704573?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-nuit to-nuit/50"></div>
          <div className="container mx-auto px-6 text-center z-10">
              <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight"
              >
                  Votre Boutique Tech à <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Casablanca</span>
              </motion.h1>
              <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                  className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8"
              >
                  Matériel informatique de pointe, conseils d'experts et service de proximité. Tout ce dont vous avez besoin pour votre passion et votre travail.
              </motion.p>
              <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4, type: 'spring' }}
              >
                  <Link to="/products" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-8 py-3 rounded-lg hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105">
                      Découvrir nos produits <ArrowRight size={20}/>
                  </Link>
              </motion.div>
          </div>
      </section>

      {/* Categories Section */}
      <motion.section 
        className="py-20"
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Nos Catégories</h2>
          <motion.div variants={containerVariants} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CategoryCard 
              icon={<Laptop size={40} />}
              title="PC Portables"
              description="Des ultrabooks légers aux stations de travail mobiles, trouvez le compagnon idéal."
              linkTo="/products"
            />
            <CategoryCard 
              icon={<Headset size={40} />}
              title="Accessoires"
              description="Claviers, souris, écrans... Optimisez votre setup avec nos périphériques de qualité."
              linkTo="/products"
            />
            <CategoryCard 
              icon={<Cpu size={40} />}
              title="Composants"
              description="Donnez vie à votre machine de rêve avec notre sélection de processeurs, cartes graphiques et plus."
              linkTo="/products"
            />
          </motion.div>
        </div>
      </motion.section>
      
      {/* Carousel Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Promotions du Moment</h2>
          <div className="relative h-[300px] md:h-[500px] w-full max-w-5xl mx-auto rounded-lg overflow-hidden border border-white/10">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                className="absolute inset-0 w-full h-full"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
              >
                <img src={promotions[imageIndex].image} alt={promotions[imageIndex].title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-8 md:p-12">
                  <h3 className="text-2xl md:text-4xl font-bold text-white">{promotions[imageIndex].title}</h3>
                  <p className="text-md md:text-lg text-slate-200 mt-2">{promotions[imageIndex].subtitle}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute top-1/2 -translate-y-1/2 left-4 z-20">
              <button onClick={() => paginate(-1)} className="bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition-colors">
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-4 z-20">
              <button onClick={() => paginate(1)} className="bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                {promotions.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setPage([i, i > imageIndex ? -1 : 1])}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${imageIndex === i ? 'bg-white scale-125' : 'bg-white/50'}`}
                    />
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Meilleures Ventes</h2>
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
