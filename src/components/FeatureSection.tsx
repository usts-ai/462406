import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaUserEdit, FaChartLine, FaLock, FaMobile, FaDatabase } from 'react-icons/fa';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div 
      className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      <div className="w-14 h-14 bg-gradient-to-br from-[#007BFF]/20 to-[#40E0D0]/20 rounded-xl flex items-center justify-center text-[#007BFF] mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const FeatureSection: React.FC = () => {
  const features = [
    {
      icon: <FaRobot size={28} />,
      title: "Conversations IA Naturelles",
      description: "Notre IA engage des conversations fluides et naturelles, spécialisées dans le domaine immobilier avec un vocabulaire expert."
    },
    {
      icon: <FaUserEdit size={28} />,
      title: "Personnalisation Complète",
      description: "Adaptez les réponses de l'IA pour qu'elles reflètent parfaitement votre style et votre expertise professionnelle."
    },
    {
      icon: <FaChartLine size={28} />,
      title: "Analyses de Performance",
      description: "Visualisez les statistiques d'interaction et optimisez votre stratégie grâce aux données d'engagement clients."
    },
    {
      icon: <FaLock size={28} />,
      title: "Sécurité des Données",
      description: "Protection avancée de vos informations avec chiffrement et conformité RGPD pour une utilisation en toute sécurité."
    },
    {
      icon: <FaMobile size={28} />,
      title: "Responsive & Multiplateforme",
      description: "Disponible sur tous vos appareils pour une expérience fluide sur ordinateur, tablette ou smartphone."
    },
    {
      icon: <FaDatabase size={28} />,
      title: "Base de Connaissances Évolutive",
      description: "Enrichissez facilement la base de connaissances de l'IA avec vos propres informations immobilières."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-5 text-gray-900">Fonctionnalités Innovantes</h2>
          <p className="text-lg text-gray-700">
            Découvrez comment notre IA révolutionne la relation client dans l'immobilier avec des outils pensés pour les professionnels.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={index}
            />
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="#demo"
            className="inline-block px-8 py-3 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir l'IA en action
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureSection;
