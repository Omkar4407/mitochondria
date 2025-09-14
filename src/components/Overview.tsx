import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Overview: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const structures = [
    {
      name: 'Outer Membrane',
      description: 'Smooth boundary that controls what enters and exits',
      color: 'from-emerald-400 to-emerald-600',
      delay: 0.2,
    },
    {
      name: 'Inner Membrane',
      description: 'Folded membrane where ATP synthesis occurs',
      color: 'from-blue-400 to-blue-600',
      delay: 0.4,
    },
    {
      name: 'Cristae',
      description: 'Folds that increase surface area for energy production',
      color: 'from-teal-400 to-teal-600',
      delay: 0.6,
    },
    {
      name: 'Matrix',
      description: 'Inner compartment containing enzymes and mitochondrial DNA',
      color: 'from-purple-400 to-purple-600',
      delay: 0.8,
    },
  ];

  return (
    <section id="overview" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            What is a <span className="text-emerald-600">Mitochondrion</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mitochondria are double-membraned organelles found in most eukaryotic cells. 
            They are often called the "powerhouses of the cell" because they generate 
            most of the cell's supply of adenosine triphosphate (ATP), the universal energy currency.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Diagram */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <svg
              width="100%"
              height="400"
              viewBox="0 0 400 300"
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8"
            >
              <defs>
                <linearGradient id="outerMembrane" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="innerMembrane" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
              </defs>

              {/* Outer membrane */}
              <motion.ellipse
                cx="200"
                cy="150"
                rx="150"
                ry="100"
                fill="url(#outerMembrane)"
                opacity="0.7"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              />

              {/* Inner membrane */}
              <motion.ellipse
                cx="200"
                cy="150"
                rx="120"
                ry="70"
                fill="url(#innerMembrane)"
                opacity="0.8"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 1, delay: 0.7 }}
              />

              {/* Cristae */}
              {[...Array(5)].map((_, i) => (
                <motion.path
                  key={i}
                  d={`M${120 + i * 25} ${120 + i * 8} Q${140 + i * 25} ${170 + (i % 2) * 15} ${160 + i * 25} ${120 + i * 8}`}
                  stroke="#1e40af"
                  strokeWidth="4"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={inView ? { pathLength: 1 } : {}}
                  transition={{ duration: 1.5, delay: 1 + i * 0.2 }}
                />
              ))}

              {/* Labels */}
              <motion.text
                x="350"
                y="80"
                className="text-sm font-semibold fill-gray-700"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
              >
                Outer Membrane
              </motion.text>
              <motion.text
                x="320"
                y="220"
                className="text-sm font-semibold fill-gray-700"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.7 }}
              >
                Inner Membrane
              </motion.text>
            </svg>
          </motion.div>

          {/* Structure Details */}
          <div className="space-y-6">
            {structures.map((structure, index) => (
              <motion.div
                key={structure.name}
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: structure.delay }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${structure.color}`} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {structure.name}
                    </h3>
                    <p className="text-gray-600">{structure.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;