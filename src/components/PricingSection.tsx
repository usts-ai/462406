import React from 'react';
import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: PlanFeature[];
  recommended?: boolean;
}

const PricingSection: React.FC = () => {
  const plans: PricingPlan[] = [
    {
      name: "Starter",
      price: "99€/mois",
      description: "Idéal pour les agents immobiliers indépendants.",
      features: [
        { text: "IA conversationnelle intégrée", included: true },
        { text: "Base de connaissances immobilières", included: true },
        { text: "Personnalisation basique", included: true },
        { text: "10 000 requêtes IA/mois", included: true },
        { text: "Statistiques d'interactions", included: true },
        { text: "Intégration site web", included: true },
        { text: "Mise à jour mensuelle", included: false },
        { text: "Support prioritaire", included: false },
        { text: "IA multi-langues", included: false },
      ]
    },
    {
      name: "Professionnel",
      price: "249€/mois",
      description: "Pour les agences immobilières à fort potentiel.",
      features: [
        { text: "IA conversationnelle intégrée", included: true },
        { text: "Base de connaissances immobilières", included: true },
        { text: "Personnalisation avancée", included: true },
        { text: "50 000 requêtes IA/mois", included: true },
        { text: "Statistiques d'interactions", included: true },
        { text: "Intégration site web", included: true },
        { text: "Mise à jour mensuelle", included: true },
        { text: "Support prioritaire", included: true },
        { text: "IA multi-langues", included: false },
      ],
      recommended: true
    },
    {
      name: "Entreprise",
      price: "499€/mois",
      description: "Solution complète pour les réseaux d'agences.",
      features: [
        { text: "IA conversationnelle intégrée", included: true },
        { text: "Base de connaissances immobilières", included: true },
        { text: "Personnalisation sur-mesure", included: true },
        { text: "Requêtes IA illimitées", included: true },
        { text: "Statistiques d'interactions", included: true },
        { text: "Intégration site web et CRM", included: true },
        { text: "Mise à jour hebdomadaire", included: true },
        { text: "Support dédié 24/7", included: true },
        { text: "IA multi-langues", included: true },
      ]
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-5 text-gray-900">
            Forfaits Adaptés à Vos Besoins
          </h2>
          <p className="text-lg text-gray-700">
            Choisissez le plan qui correspond le mieux à votre activité immobilière et commencez à transformer votre relation client.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden ${
                plan.recommended 
                  ? 'shadow-xl border-2 border-[#007BFF] transform md:-translate-y-4' 
                  : 'shadow-lg border border-gray-200'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: plan.recommended ? -8 : -4,
                transition: { duration: 0.3 }
              }}
            >
              {plan.recommended && (
                <div className="bg-[#007BFF] text-white text-center py-2 text-sm font-medium">
                  Recommandé
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl md:text-4xl font-bold text-[#007BFF]">{plan.price}</span>
                </div>
                <p className="text-gray-600 mb-8">{plan.description}</p>
                
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className={`mt-1 mr-2 ${feature.included ? 'text-green-500' : 'text-gray-400'}`}>
                        <FaCheck size={16} />
                      </div>
                      <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <motion.a
                  href="#contact"
                  className={`mt-8 block text-center py-3 px-6 rounded-lg font-medium ${
                    plan.recommended
                      ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white shadow-md'
                      : 'bg-white text-[#007BFF] border border-[#007BFF]'
                  }`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {plan.recommended ? 'Commencer maintenant' : 'Choisir ce forfait'}
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-12 text-center text-gray-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p>Besoin d'une solution sur mesure pour votre entreprise ?</p>
          <motion.a
            href="#contact"
            className="inline-block mt-2 font-medium text-[#007BFF] hover:underline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contactez-nous pour un forfait personnalisé
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
