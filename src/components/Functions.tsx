import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, Battery, Shield, Droplets } from 'lucide-react';

const Functions: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const functions = [
    {
      icon: Zap,
      title: 'ATP Production',
      description: 'Generate adenosine triphosphate through cellular respiration',
      details: 'Mitochondria produce up to 95% of the cell\'s ATP through the electron transport chain and oxidative phosphorylation. This process converts glucose and oxygen into usable energy.',
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50',
    },
    {
      icon: Battery,
      title: 'Energy Metabolism',
      description: 'Regulate cellular energy balance and metabolic processes',
      details: 'They control the cell\'s metabolic state by responding to energy demands and regulating the breakdown of carbohydrates, fats, and proteins for energy production.',
      color: 'from-green-400 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50',
    },
    {
      icon: Shield,
      title: 'Apoptosis Control',
      description: 'Trigger programmed cell death when cells are damaged',
      details: 'Mitochondria release cytochrome c and other pro-apoptotic factors when cells are stressed or damaged, initiating controlled cell death to protect the organism.',
      color: 'from-red-400 to-pink-500',
      bgColor: 'from-red-50 to-pink-50',
    },
    {
      icon: Droplets,
      title: 'Calcium Storage',
      description: 'Regulate calcium levels for cellular signaling',
      details: 'They act as calcium reservoirs, taking up excess calcium from the cytoplasm and releasing it when needed for muscle contraction and cellular signaling.',
      color: 'from-blue-400 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
    },
  ];

  return (
    <section id="functions" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Essential <span className="text-emerald-600">Functions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the critical roles mitochondria play in cellular processes
            and how they maintain life at the molecular level.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {functions.map((func, index) => {
            const Icon = func.icon;
            const isActive = activeCard === index;
            
            return (
              <motion.div
                key={func.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative p-6 rounded-2xl cursor-pointer transform transition-all duration-300 ${
                  isActive ? 'scale-105 z-10' : 'hover:scale-102'
                }`}
                style={{
                  background: isActive 
                    ? `linear-gradient(135deg, ${func.bgColor.replace('from-', '').replace(' to-', ', ')})` 
                    : 'white'
                }}
                onClick={() => setActiveCard(isActive ? null : index)}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-center">
                  <motion.div
                    className={`inline-flex p-4 rounded-full bg-gradient-to-r ${func.color} mb-4`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Icon size={32} className="text-white" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {func.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 text-sm">
                    {func.description}
                  </p>

                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={isActive ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {func.details}
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="mt-4 text-xs text-gray-500"
                    animate={{ opacity: isActive ? 0 : 1 }}
                  >
                    Click to learn more
                  </motion.div>
                </div>

                {/* Animated border for active card */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-emerald-400"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ATP Production Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            ATP Production Process
          </h3>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-8">
            {['Glucose + O₂', 'Electron Transport', 'ATP Synthesis'].map((step, index) => (
              <React.Fragment key={step}>
                <motion.div
                  className="flex flex-col items-center"
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 1 + index * 0.3 }}
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                    {index + 1}
                  </div>
                  <p className="text-sm font-semibold text-gray-700 text-center">{step}</p>
                </motion.div>
                
                {index < 2 && (
                  <motion.div
                    className="hidden md:block w-8 h-1 bg-gradient-to-r from-emerald-400 to-blue-500"
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.8, delay: 1.5 + index * 0.3 }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Functions;