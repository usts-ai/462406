import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaRobot, FaUser } from 'react-icons/fa';

interface Message {
  id: number;
  text: string;
  isAi: boolean;
  timestamp: Date;
}

const AIDemo: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Bonjour ! Je suis votre assistant IA immobilier. Comment puis-je vous aider aujourd'hui ?",
      isAi: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endOfMessagesRef = useRef<null | HTMLDivElement>(null);
  
  // Préconfigurez quelques questions immobilières pour la démonstration
  const demoQuestions = [
    "Quels sont les avantages fiscaux pour un investissement locatif ?",
    "Comment évaluer le potentiel locatif d'un bien ?",
    "Quelles sont les tendances du marché immobilier actuellement ?",
    "Quels documents sont nécessaires pour une vente immobilière ?"
  ];

  // Simulez des réponses de l'IA pour la démonstration
  const demoResponses: { [key: string]: string } = {
    "Quels sont les avantages fiscaux pour un investissement locatif ?": 
      "Pour un investissement locatif, vous pouvez bénéficier de plusieurs avantages fiscaux comme la loi Pinel (réduction d'impôt jusqu'à 21%), le dispositif Denormandie pour la rénovation, ou encore le statut LMNP permettant l'amortissement du bien. Ces dispositifs varient selon la durée d'engagement locatif, la zone géographique et le type de bien. Je peux vous détailler celui qui vous intéresse plus particulièrement.",
    
    "Comment évaluer le potentiel locatif d'un bien ?": 
      "Pour évaluer le potentiel locatif d'un bien, analysez ces facteurs clés : l'emplacement (proximité des transports, commerces, écoles), l'état général du bien, les équipements et services à proximité, le rendement locatif moyen du quartier, ainsi que la demande locative locale. Un bien bien situé dans une zone à forte demande locative offrira généralement un meilleur potentiel de rentabilité. N'hésitez pas à consulter les indices de loyers de référence dans la zone concernée.",
    
    "Quelles sont les tendances du marché immobilier actuellement ?": 
      "Actuellement, le marché immobilier français montre plusieurs tendances notables : une stabilisation des prix après une période de hausse significative, un intérêt croissant pour les villes moyennes et périphériques suite au développement du télétravail, une demande accrue pour des logements avec espaces extérieurs et une préoccupation grandissante pour la performance énergétique des biens en raison des nouvelles réglementations. Les taux d'intérêt ont également un impact important sur la dynamique du marché.",
    
    "Quels documents sont nécessaires pour une vente immobilière ?": 
      "Pour une vente immobilière, plusieurs documents sont obligatoires : le titre de propriété, les diagnostics techniques (DPE, amiante, plomb, etc.), le métrage loi Carrez pour les copropriétés, l'état daté et les PV d'assemblées générales des 3 dernières années en copropriété, le certificat d'urbanisme et les plans du logement. S'y ajoutent l'état hypothécaire et les autorisations d'urbanisme si des travaux ont été réalisés. Ces documents garantissent la transparence et la sécurité de la transaction."
  };

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;
    
    const newUserMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isAi: false,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsTyping(true);
    
    // Simulate AI typing delay
    setTimeout(() => {
      let aiResponse = "Je vous remercie pour votre question. En tant qu'expert immobilier, je peux vous dire que ce sujet mérite une analyse approfondie. Pourriez-vous me préciser davantage votre contexte pour vous apporter une réponse personnalisée ?";
      
      // Check if we have a predefined answer for this question
      for (const [question, response] of Object.entries(demoResponses)) {
        if (inputText.toLowerCase().includes(question.toLowerCase().substring(0, 15))) {
          aiResponse = response;
          break;
        }
      }
      
      const newAiMessage: Message = {
        id: messages.length + 2,
        text: aiResponse,
        isAi: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, newAiMessage]);
      setIsTyping(false);
    }, 1500);
  };
  
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <section id="demo" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-5 text-gray-900">
            Essayez Notre IA Immobilière
          </h2>
          <p className="text-lg text-gray-700">
            Posez des questions comme si vous parliez à un expert immobilier et voyez la puissance de notre assistant IA en action.
          </p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] p-4 text-white">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <FaRobot className="text-[#007BFF] text-xl" />
              </div>
              <div className="ml-3">
                <h3 className="font-medium">Assistant IA Immobilier</h3>
                <div className="flex items-center text-sm">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-2"></span>
                  <span>En ligne</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Chat Messages */}
          <div 
            className="h-96 overflow-y-auto p-4 bg-gray-50"
            style={{ scrollBehavior: 'smooth' }}
          >
            <AnimatePresence initial={false}>
              {messages.map(message => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`flex mb-4 ${message.isAi ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-3/4 rounded-lg px-4 py-3 ${
                      message.isAi 
                        ? 'bg-white text-gray-800 shadow border-l-4 border-[#007BFF]' 
                        : 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white'
                    }`}
                  >
                    <div className="flex items-center mb-1">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${
                        message.isAi ? 'bg-[#007BFF]/10' : 'bg-white/20'
                      }`}>
                        {message.isAi ? <FaRobot className="text-[#007BFF] text-sm" /> : <FaUser className="text-white text-sm" />}
                      </div>
                      <span className="text-xs opacity-70">
                        {message.isAi ? 'Assistant IA' : 'Vous'} • {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </span>
                    </div>
                    <p className="text-sm md:text-base">{message.text}</p>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex justify-start mb-4"
                >
                  <div className="bg-white text-gray-800 rounded-lg px-4 py-3 shadow border-l-4 border-[#007BFF]">
                    <div className="flex items-center mb-1">
                      <div className="w-6 h-6 bg-[#007BFF]/10 rounded-full flex items-center justify-center mr-2">
                        <FaRobot className="text-[#007BFF] text-sm" />
                      </div>
                      <span className="text-xs text-gray-500">Assistant IA</span>
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 rounded-full bg-[#007BFF] animate-bounce" style={{ animationDelay: '0s' }}></div>
                      <div className="w-2 h-2 rounded-full bg-[#007BFF] animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 rounded-full bg-[#007BFF] animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={endOfMessagesRef} />
            </AnimatePresence>
          </div>
          
          {/* Quick Questions */}
          <div className="bg-gray-50 p-4 border-t border-gray-200 overflow-x-auto">
            <div className="flex gap-2 pb-2">
              {demoQuestions.map((question, index) => (
                <motion.button 
                  key={index}
                  className="whitespace-nowrap px-3 py-1 bg-white text-[#007BFF] border border-[#007BFF] rounded-full text-sm hover:bg-[#007BFF] hover:text-white transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setInputText(question);
                  }}
                >
                  {question.length > 25 ? question.substring(0, 25) + '...' : question}
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Chat Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Posez une question immobilière..."
                className="flex-1 border border-gray-300 rounded-l-lg p-3 focus:outline-none focus:border-[#007BFF]"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <motion.button 
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white p-3 rounded-r-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
              >
                <FaPaperPlane />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIDemo;
