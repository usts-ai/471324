import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = [
    { name: 'Facebook', icon: 'F' },
    { name: 'Instagram', icon: 'I' },
    { name: 'Twitter', icon: 'T' },
    { name: 'LinkedIn', icon: 'L' },
  ];

  const footerLinks = {
    produits: ['Nourriture pour chiens', 'Nourriture pour chats', 'Friandises', 'Compléments'],
    entreprise: ['À propos', 'Notre histoire', 'Engagements', 'Carrières'],
    support: ['FAQ', 'Livraison', 'Retours', 'Contact'],
    légal: ['CGV', 'Mentions légales', 'Politique de confidentialité', 'Cookies'],
  };

  return (
    <footer className="bg-gradient-to-br from-[#000000] via-gray-900 to-[#1a1a1a] text-white mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#E60023] to-[#FF6F00] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-2xl font-bold">PremiumPets</span>
            </div>
            <p className="text-gray-400 mb-6">
              Votre partenaire de confiance pour l'alimentation haut de gamme de vos compagnons à quatre pattes.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#E60023] transition-colors"
                >
                  <span className="font-bold">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4 capitalize">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
                  >
                    <a
                      href="#"
                      className="text-gray-400 hover:text-[#FF6F00] transition-colors inline-block"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400"
        >
          <p>&copy; 2024 PremiumPets. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
