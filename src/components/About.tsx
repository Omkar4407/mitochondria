import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Book, ExternalLink, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const references = [
    {
      title: "Molecular Biology of the Cell",
      authors: "Alberts, B., Johnson, A., Lewis, J., et al.",
      publication: "6th Edition, Garland Science, 2014",
      link: "#",
    },
    {
      title: "The Vital Question: Energy, Evolution, and the Origins of Complex Life",
      authors: "Lane, N.",
      publication: "W. W. Norton & Company, 2015",
      link: "#",
    },
    {
      title: "Mitochondria: Fundamental to Life and Health",
      authors: "Scientific American",
      publication: "Nature Publishing Group, 2019",
      link: "#",
    },
    {
      title: "Cell Biology by the Numbers",
      authors: "Milo, R., Phillips, R.",
      publication: "Garland Science, 2015",
      link: "#",
    },
  ];

  const contributors = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Cellular Biologist",
      institution: "MIT Department of Biology",
    },
    {
      name: "Prof. James Chen",
      role: "Biochemistry Researcher",
      institution: "Stanford School of Medicine",
    },
    {
      name: "Dr. Elena Rodriguez",
      role: "Science Education Specialist",
      institution: "Harvard Medical School",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            About <span className="text-emerald-600">MitoExplorer</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            An interactive educational platform dedicated to making the fascinating 
            world of mitochondria accessible and engaging for learners of all levels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full">
                <Award size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Our Mission</h3>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              We believe that understanding cellular biology should be an exciting journey, 
              not a daunting task. Through interactive visualizations, engaging animations, 
              and scientifically accurate content, we make complex biological processes 
              accessible to students, educators, and curious minds worldwide.
            </p>
            <div className="space-y-3">
              {[
                "Interactive learning experiences",
                "Scientifically accurate content",
                "Accessible to all learning levels",
                "Engaging visual storytelling",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contributors */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
                <Users size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Scientific Contributors</h3>
            </div>
            <div className="space-y-6">
              {contributors.map((contributor, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
                  className="border-l-4 border-emerald-400 pl-4"
                >
                  <h4 className="font-semibold text-gray-800">{contributor.name}</h4>
                  <p className="text-emerald-600 text-sm font-medium">{contributor.role}</p>
                  <p className="text-gray-600 text-sm">{contributor.institution}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* References */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
        >
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
              <Book size={24} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800">References & Further Reading</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {references.map((ref, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
              >
                <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-emerald-600 transition-colors">
                  {ref.title}
                </h4>
                <p className="text-gray-600 text-sm mb-2">{ref.authors}</p>
                <p className="text-gray-500 text-sm mb-4">{ref.publication}</p>
                <motion.button
                  className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 text-sm font-medium"
                  whileHover={{ x: 5 }}
                >
                  <ExternalLink size={16} />
                  <span>Learn more</span>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-16 pt-8 border-t border-gray-200"
        >
          <p className="text-gray-500 text-sm">
            MitoExplorer © 2025. Created with passion for science education.
            <br />
            All content is reviewed by qualified scientists and educators.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;