import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, X, RotateCcw, Trophy } from 'lucide-react';

const Quiz: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = [
    {
      question: "What is the primary function of mitochondria?",
      options: [
        "Protein synthesis",
        "ATP production",
        "DNA replication",
        "Waste removal"
      ],
      correct: 1,
      explanation: "Mitochondria are known as the 'powerhouses of the cell' because they produce ATP through cellular respiration."
    },
    {
      question: "How many membranes do mitochondria have?",
      options: [
        "One membrane",
        "Two membranes",
        "Three membranes",
        "No membranes"
      ],
      correct: 1,
      explanation: "Mitochondria have two membranes: an outer membrane and an inner membrane with folds called cristae."
    },
    {
      question: "Where does mitochondrial DNA come from?",
      options: [
        "Both parents equally",
        "Only from the father",
        "Only from the mother",
        "It's created in the cell"
      ],
      correct: 2,
      explanation: "Mitochondrial DNA is inherited maternally because sperm mitochondria are destroyed after fertilization."
    },
    {
      question: "What are the folds in the inner mitochondrial membrane called?",
      options: [
        "Ribosomes",
        "Cristae",
        "Matrices",
        "Cytoplasm"
      ],
      correct: 1,
      explanation: "Cristae are the folds of the inner mitochondrial membrane that increase surface area for ATP production."
    }
  ];

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) return "Perfect! You're a mitochondria expert! 🎉";
    if (percentage >= 75) return "Excellent work! You know your mitochondria! 👏";
    if (percentage >= 50) return "Good job! Keep learning about these amazing organelles! 👍";
    return "Keep studying! Mitochondria are fascinating to explore! 📚";
  };

  return (
    <section id="quiz" className="py-20 bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Test Your <span className="text-emerald-600">Knowledge</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take our interactive quiz to see how much you've learned about mitochondria!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          {!quizComplete ? (
            <>
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium text-gray-600">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                  <span className="text-sm font-medium text-emerald-600">
                    Score: {score}/{questions.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Question */}
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
                  {questions[currentQuestion].question}
                </h3>

                <div className="grid gap-4">
                  {questions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={() => !showResult && handleAnswer(index)}
                      disabled={showResult}
                      className={`p-4 rounded-xl text-left transition-all duration-300 ${
                        showResult
                          ? index === questions[currentQuestion].correct
                            ? 'bg-green-100 border-2 border-green-500 text-green-800'
                            : index === selectedAnswer
                            ? 'bg-red-100 border-2 border-red-500 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                          : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent hover:border-emerald-300'
                      }`}
                      whileHover={!showResult ? { scale: 1.02, x: 5 } : {}}
                      whileTap={!showResult ? { scale: 0.98 } : {}}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{option}</span>
                        {showResult && (
                          <div className="flex-shrink-0 ml-4">
                            {index === questions[currentQuestion].correct ? (
                              <Check size={20} className="text-green-600" />
                            ) : index === selectedAnswer ? (
                              <X size={20} className="text-red-600" />
                            ) : null}
                          </div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Explanation and Next Button */}
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="border-t pt-6"
                >
                  <div className="bg-blue-50 p-6 rounded-xl mb-6">
                    <h4 className="font-semibold text-blue-800 mb-2">Explanation:</h4>
                    <p className="text-blue-700">{questions[currentQuestion].explanation}</p>
                  </div>

                  <motion.button
                    onClick={nextQuestion}
                    className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
                  </motion.button>
                </motion.div>
              )}
            </>
          ) : (
            /* Quiz Complete */
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <motion.div
                className="mb-8"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Trophy size={80} className="mx-auto text-yellow-500 mb-4" />
              </motion.div>

              <h3 className="text-3xl font-bold text-gray-800 mb-4">
                Quiz Complete!
              </h3>

              <div className="mb-6">
                <div className="text-6xl font-bold text-emerald-600 mb-2">
                  {score}/{questions.length}
                </div>
                <p className="text-gray-600 text-lg">
                  {Math.round((score / questions.length) * 100)}% Correct
                </p>
              </div>

              <p className="text-xl text-gray-700 mb-8">
                {getScoreMessage()}
              </p>

              <motion.button
                onClick={resetQuiz}
                className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow flex items-center space-x-2 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw size={20} />
                <span>Take Quiz Again</span>
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Quiz;