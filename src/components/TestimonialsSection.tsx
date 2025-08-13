import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: "Marie Dupont",
    role: "Directrice d'agence immobilière",
    company: "Immobilier Élite",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
    text: "Depuis l'intégration de cette IA sur notre site, nos conversions ont augmenté de 35%. Les clients apprécient d'obtenir des réponses précises et personnalisées à leurs questions immobilières, même en dehors des heures de bureau.",
    rating: 5
  },
  {
    id: 2,
    name: "Thomas Bernard",
    role: "Agent immobilier indépendant",
    company: "Bernard Immobilier",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
    text: "Je craignais que l'IA ne puisse pas répondre avec mon niveau d'expertise, mais j'ai été bluffé par sa capacité à intégrer mon style et mes connaissances. Cela me permet de me concentrer sur mes clients prioritaires tout en offrant un service de qualité à tous.",
    rating: 5
  },
  {
    id: 3,
    name: "Sophie Legrand",
    role: "Responsable marketing",
    company: "Groupe Habitat France",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
    text: "L'IA a transformé notre approche client. La facilité avec laquelle nous pouvons mettre à jour ses connaissances est remarquable. Nos équipes gagnent un temps précieux et nos clients obtiennent des informations fiables instantanément.",
    rating: 4
  }
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-5 text-gray-900">Témoignages de Nos Clients</h2>
          <p className="text-lg text-gray-700">
            Découvrez comment notre IA immobilière transforme l'expérience client pour les professionnels du secteur.
          </p>
        </motion.div>
        
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Testimonials */}
          <div className="hidden md:block">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="bg-white p-8 rounded-2xl shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center">
                      <div className="w-14 h-14 rounded-full overflow-hidden mr-4">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                        <p className="text-xs text-[#007BFF]">{testimonial.company}</p>
                      </div>
                    </div>
                    <FaQuoteLeft className="text-[#40E0D0] opacity-40 text-2xl" />
                  </div>
                  <p className="text-gray-700 mb-4">{testimonial.text}</p>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'} mr-1`} 
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Mobile Testimonials */}
          <div className="md:hidden">
            <motion.div
              key={testimonials[activeIndex].id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center">
                  <div className="w-14 h-14 rounded-full overflow-hidden mr-4">
                    <img 
                      src={testimonials[activeIndex].image} 
                      alt={testimonials[activeIndex].name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonials[activeIndex].name}</h4>
                    <p className="text-sm text-gray-600">{testimonials[activeIndex].role}</p>
                    <p className="text-xs text-[#007BFF]">{testimonials[activeIndex].company}</p>
                  </div>
                </div>
                <FaQuoteLeft className="text-[#40E0D0] opacity-40 text-2xl" />
              </div>
              <p className="text-gray-700 mb-4">{testimonials[activeIndex].text}</p>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={`${i < testimonials[activeIndex].rating ? 'text-yellow-400' : 'text-gray-300'} mr-1`} 
                  />
                ))}
              </div>
            </motion.div>
            
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full ${
                    activeIndex === index ? 'bg-[#007BFF]' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <div className="flex justify-between mt-8">
              <motion.button
                onClick={handlePrev}
                className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#007BFF]"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaChevronLeft />
              </motion.button>
              <motion.button
                onClick={handleNext}
                className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#007BFF]"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaChevronRight />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
