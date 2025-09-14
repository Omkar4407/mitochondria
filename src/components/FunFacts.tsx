import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { RotateCcw, Zap, Globe, Clock } from 'lucide-react';

const FunFacts: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const toggleCard = (index: number) => {
    setFlippedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const facts = [
    {
      icon: Globe,
      title: 'Ancient Origins',
      fact: 'Mitochondria were once independent bacteria that became part of our cells about 2 billion years ago!',
      detail: 'This process, called endosymbiosis, is why mitochondria have their own DNA and can reproduce independently of the cell.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
    },
    {
      icon: Zap,
      title: 'Power Output',
      fact: 'Your mitochondria produce your body weight in ATP every single day!',
      detail: 'An average 70kg person produces about 70kg of ATP daily. This ATP is constantly recycled - each molecule is used and regenerated about 1000 times per day.',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50',
    },
    {
      icon: RotateCcw,
      title: 'Maternal Inheritance',
      fact: 'All your mitochondria come from your mother, none from your father!',
      detail: 'Sperm mitochondria are destroyed after fertilization, so mitochondrial DNA is inherited matrilineally. This makes it perfect for tracing human ancestry.',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50',
    },
    {
      icon: Clock,
      title: 'Cellular Lifespan',
      fact: 'Heart muscle cells can have up to 5,000 mitochondria each!',
      detail: 'Active tissues like heart and brain have the highest mitochondrial density because they need constant energy. Liver cells typically have around 2,000.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
    },
  ];

  return (
    <section id="facts" className="py-20 bg-gradient-to-br from-indigo-50 via-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Amazing <span className="text-emerald-600">Fun Facts</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover fascinating and surprising facts about mitochondria that will
            change how you think about these cellular powerhouses.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {facts.map((fact, index) => {
            const Icon = fact.icon;
            const isFlipped = flippedCards.includes(index);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative h-80 perspective-1000"
              >
                <motion.div
                  className="relative w-full h-full cursor-pointer preserve-3d"
                  onClick={() => toggleCard(index)}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Front of card */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-white shadow-xl border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
                    <motion.div
                      className={`p-4 rounded-full bg-gradient-to-r ${fact.color} mb-6`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <Icon size={32} className="text-white" />
                    </motion.div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      {fact.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {fact.fact}
                    </p>

                    <motion.div
                      className="flex items-center space-x-2 text-emerald-600 text-sm font-medium"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <RotateCcw size={16} />
                      <span>Click to learn more</span>
                    </motion.div>
                  </div>

                  {/* Back of card */}
                  <div 
                    className={`absolute inset-0 w-full h-full backface-hidden rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col justify-center text-center transform rotate-y-180`}
                    style={{ background: `linear-gradient(135deg, ${fact.bgColor.replace('from-', '').replace(' to-', ', ')})` }}
                  >
                    <motion.div
                      className={`p-3 rounded-full bg-gradient-to-r ${fact.color} mb-4 mx-auto`}
                      initial={{ scale: 0 }}
                      animate={isFlipped ? { scale: 1 } : { scale: 0 }}
                      transition={{ duration: 0.3, delay: isFlipped ? 0.3 : 0 }}
                    >
                      <Icon size={24} className="text-white" />
                    </motion.div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                      Did You Know?
                    </h3>
                    
                    <p className="text-gray-700 text-sm leading-relaxed mb-6">
                      {fact.detail}
                    </p>

                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCard(index);
                      }}
                      className="text-emerald-600 text-sm font-medium hover:text-emerald-700 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ← Back to fact
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            { number: '37', label: 'Genes in mitochondrial DNA', suffix: '' },
            { number: '10', label: 'Percent of body weight', suffix: '%' },
            { number: '1000', label: 'Mitochondria per liver cell', suffix: '+' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100"
              whileHover={{ y: -5 }}
            >
              <motion.div
                className="text-4xl font-bold text-emerald-600 mb-2"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
              >
                {stat.number}{stat.suffix}
              </motion.div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FunFacts;