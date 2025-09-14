import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const DeepDive: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Glycolysis',
      description: 'Glucose is broken down in the cytoplasm, producing pyruvate and a small amount of ATP.',
      color: 'from-purple-400 to-purple-600',
    },
    {
      title: 'Krebs Cycle',
      description: 'Pyruvate enters mitochondria and is further broken down, producing CO₂ and electron carriers.',
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Electron Transport Chain',
      description: 'Electrons move through protein complexes, pumping protons across the inner membrane.',
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'ATP Synthesis',
      description: 'Proton gradient drives ATP synthase to produce ATP from ADP and phosphate.',
      color: 'from-yellow-400 to-yellow-600',
    },
  ];

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % steps.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [inView, steps.length]);

  return (
    <section id="deep-dive" className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 to-transparent" />
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400 rounded-full opacity-30"
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -100, 50, 0],
              scale: [1, 1.5, 0.5, 1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            The <span className="text-emerald-400">Electron Transport Chain</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Journey through the intricate process of cellular respiration and discover
            how mitochondria convert nutrients into the energy that powers life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <svg
                width="100%"
                height="400"
                viewBox="0 0 500 400"
                className="overflow-visible"
              >
                <defs>
                  <linearGradient id="membraneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Mitochondrial membranes */}
                <rect x="50" y="150" width="400" height="100" rx="50" fill="url(#membraneGradient)" opacity="0.3" />
                <rect x="70" y="170" width="360" height="60" rx="30" fill="url(#membraneGradient)" opacity="0.5" />

                {/* Protein complexes */}
                {[...Array(4)].map((_, i) => (
                  <motion.rect
                    key={i}
                    x={100 + i * 80}
                    y={160}
                    width={20}
                    height={80}
                    rx={10}
                    fill="#f59e0b"
                    filter="url(#glow)"
                    animate={currentStep >= i ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.3 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                ))}

                {/* Electrons flowing */}
                <motion.circle
                  cx={120 + (currentStep * 80)}
                  cy={180}
                  r="6"
                  fill="#ef4444"
                  filter="url(#glow)"
                  animate={{
                    cx: [120, 200, 280, 360],
                    cy: [180, 175, 185, 180],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* ATP molecules */}
                {[...Array(6)].map((_, i) => (
                  <motion.circle
                    key={i}
                    cx={150 + i * 40}
                    cy={280}
                    r="8"
                    fill="#10b981"
                    filter="url(#glow)"
                    initial={{ scale: 0 }}
                    animate={currentStep === 3 ? { 
                      scale: [0, 1.2, 1],
                      y: [0, -20, 0],
                    } : { scale: 0 }}
                    transition={{ 
                      duration: 1,
                      delay: i * 0.1,
                      repeat: currentStep === 3 ? Infinity : 0,
                      repeatDelay: 2,
                    }}
                  />
                ))}

                {/* Labels */}
                <text x="250" y="130" textAnchor="middle" className="fill-white text-sm font-semibold">
                  Inner Mitochondrial Membrane
                </text>
                <text x="250" y="320" textAnchor="middle" className="fill-emerald-400 text-lg font-bold">
                  ATP Production
                </text>
              </svg>
            </div>
          </motion.div>

          {/* Step-by-step explanation */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`p-6 rounded-xl transition-all duration-500 ${
                  currentStep === index
                    ? 'bg-white/20 scale-105 border-2 border-emerald-400'
                    : 'bg-white/10 border border-white/20'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <motion.div
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold`}
                    animate={currentStep === index ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    {index + 1}
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Energy flow visualization */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6">Energy Conversion Efficiency</h3>
            <div className="flex justify-center items-center space-x-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-400">38</div>
                <div className="text-gray-300">ATP molecules</div>
              </div>
              <div className="text-white text-2xl">←</div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400">1</div>
                <div className="text-gray-300">Glucose molecule</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DeepDive;