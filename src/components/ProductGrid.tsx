import { motion } from 'framer-motion';
import { useState } from 'react';
import ProductCard from './ProductCard';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'chien' | 'chat';
  rating: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Croquettes Premium Chien',
    description: 'Croquettes riches en protéines pour chiens adultes, sans céréales, avec saumon et légumes.',
    price: 45.90,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&h=600&fit=crop',
    category: 'chien',
    rating: 5,
  },
  {
    id: 2,
    name: 'Pâtée Gourmet Chat',
    description: 'Pâtée au thon et légumes pour chats, riche en oméga-3 et vitamines essentielles.',
    price: 32.50,
    image: 'https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=600&h=600&fit=crop',
    category: 'chat',
    rating: 4,
  },
  {
    id: 3,
    name: 'Friandises Dentaires Chien',
    description: 'Friandises naturelles pour l\'hygiène dentaire, à base de viande séchée et menthe.',
    price: 18.90,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=600&fit=crop',
    category: 'chien',
    rating: 5,
  },
  {
    id: 4,
    name: 'Croquettes Chat Stérilisé',
    description: 'Formule spéciale pour chats stérilisés, faible en calories, avec poulet et riz.',
    price: 38.90,
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=600&fit=crop',
    category: 'chat',
    rating: 4,
  },
  {
    id: 5,
    name: 'Complément Vitamines Chien',
    description: 'Complexe vitaminé pour renforcer le système immunitaire et la vitalité de votre chien.',
    price: 24.90,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=600&fit=crop',
    category: 'chien',
    rating: 5,
  },
  {
    id: 6,
    name: 'Jouets Comestibles Chat',
    description: 'Jouets à mâcher enrichis en herbe à chat, pour stimuler et divertir votre félin.',
    price: 12.90,
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=600&fit=crop',
    category: 'chat',
    rating: 4,
  },
  {
    id: 7,
    name: 'Pâtée Premium Chien Senior',
    description: 'Alimentation adaptée aux chiens seniors, facile à digérer, avec poulet et légumes tendres.',
    price: 42.90,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&h=600&fit=crop',
    category: 'chien',
    rating: 5,
  },
  {
    id: 8,
    name: 'Croquettes Chaton Premium',
    description: 'Croquettes spécialement formulées pour les chatons, riches en protéines et calcium.',
    price: 35.90,
    image: 'https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=600&h=600&fit=crop',
    category: 'chat',
    rating: 5,
  },
];

const ProductGrid = () => {
  const [filter, setFilter] = useState<'tous' | 'chien' | 'chat'>('tous');

  const filteredProducts = filter === 'tous' 
    ? products 
    : products.filter(p => p.category === filter);

  const filters = [
    { label: 'Tous', value: 'tous' as const },
    { label: '🐕 Chiens', value: 'chien' as const },
    { label: '🐱 Chats', value: 'chat' as const },
  ];

  return (
    <section id="produits" className="py-20 bg-gradient-to-b from-white to-[#FFC0CB]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#000000] mb-4">
            Nos <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">Produits</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de produits premium pour le bien-être de vos animaux
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {filters.map((filterOption) => (
            <motion.button
              key={filterOption.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(filterOption.value)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                filter === filterOption.value
                  ? 'bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {filterOption.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductGrid;
