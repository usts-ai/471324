import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';

const HomePage = () => {
  const features = [
    {
      icon: '🚚',
      title: 'Livraison Rapide',
      description: 'Livraison gratuite dès 50€ d\'achat',
    },
    {
      icon: '✅',
      title: 'Qualité Premium',
      description: 'Produits sélectionnés avec soin',
    },
    {
      icon: '💚',
      title: '100% Naturel',
      description: 'Sans additifs ni conservateurs',
    },
    {
      icon: '💳',
      title: 'Paiement Sécurisé',
      description: 'Transactions protégées',
    },
  ];

  const blogPosts = [
    {
      title: 'Les bienfaits d\'une alimentation naturelle pour votre chien',
      excerpt: 'Découvrez pourquoi choisir une alimentation naturelle peut améliorer la santé de votre compagnon...',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop',
      date: '15 Jan 2024',
    },
    {
      title: 'Comment bien nourrir votre chat stérilisé',
      excerpt: 'Les besoins nutritionnels spécifiques des chats stérilisés et comment y répondre...',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=400&fit=crop',
      date: '10 Jan 2024',
    },
    {
      title: 'Top 5 des ingrédients à privilégier dans l\'alimentation animale',
      excerpt: 'Une liste des meilleurs ingrédients pour garantir une alimentation équilibrée...',
      image: 'https://images.unsplash.com/photo-1545529468-42764ef8c85f?w=600&h=400&fit=crop',
      date: '5 Jan 2024',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductGrid />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#000000] mb-4">
              Pourquoi nous <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">choisir</span> ?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg text-center"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="text-5xl mb-4"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-[#000000] mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="py-20 bg-gradient-to-b from-[#FFC0CB]/20 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-[#000000] mb-4">
              Notre <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">Blog</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Conseils et actualités pour prendre soin de vos animaux
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sm text-gray-500">{post.date}</span>
                  <h3 className="text-xl font-bold text-[#000000] mt-2 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-[#E60023] font-semibold flex items-center gap-2"
                  >
                    Lire la suite
                    <span>→</span>
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gradient-to-br from-[#000000] to-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Rejoignez la <span className="bg-gradient-to-r from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">famille PremiumPets</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Inscrivez-vous à notre newsletter pour recevoir des offres exclusives et des conseils pour vos compagnons
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-6 py-4 rounded-full text-[#000000] focus:outline-none focus:ring-2 focus:ring-[#E60023]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] rounded-full font-semibold"
              >
                S'inscrire
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
