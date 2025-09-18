import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, HelpCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface QuestionsStepProps {
  questions: string[];
  onSubmit: (answers: string[]) => void;
  isLoading: boolean;
}

const QuestionsStep = ({ questions, onSubmit, isLoading }: QuestionsStepProps) => {
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    setAnswers(new Array(questions.length).fill(''));
  }, [questions]);

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    const filledAnswers = answers.filter(answer => answer.trim() !== '');
    if (filledAnswers.length > 0) {
      onSubmit(answers);
    }
  };

  const isCurrentAnswerFilled = answers[currentQuestionIndex]?.trim() !== '';
  const allRequiredAnswered = answers.filter(answer => answer.trim() !== '').length >= Math.min(2, questions.length);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      {/* Progress indicator */}
      <div className="flex items-center justify-center space-x-2 mb-8">
        {questions.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentQuestionIndex
                ? 'w-8 bg-gradient-primary'
                : index < currentQuestionIndex
                ? 'w-4 bg-primary/60'
                : 'w-4 bg-border'
            }`}
          />
        ))}
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="glass-card border-0">
            <CardHeader className="text-center pb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mx-auto w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center mb-4"
              >
                <HelpCircle className="h-6 w-6 text-primary-foreground" />
              </motion.div>
              
              <CardTitle className="text-xl text-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h3 className="text-lg font-medium text-foreground mb-4 text-center">
                  {questions[currentQuestionIndex]}
                </h3>
                
                <Textarea
                  placeholder="Share your thoughts here..."
                  value={answers[currentQuestionIndex] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestionIndex, e.target.value)}
                  className="min-h-[120px] bg-card/50 border-border/50 focus:border-primary focus:bg-card/80 transition-all duration-300"
                  disabled={isLoading}
                />
              </motion.div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center pt-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0 || isLoading}
                  className="bg-card/50 border-border hover:bg-card"
                >
                  Previous
                </Button>

                <div className="flex gap-3">
                  {currentQuestionIndex < questions.length - 1 ? (
                    <Button
                      onClick={handleNext}
                      disabled={isLoading}
                      className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    >
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={!allRequiredAnswered || isLoading}
                      className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    >
                      {isLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <Loader2 className="h-4 w-4" />
                          </motion.div>
                          Creating itinerary...
                        </>
                      ) : (
                        <>
                          Generate Itinerary
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Quick overview of all questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid gap-3"
      >
        {questions.map((question, index) => (
          <motion.div
            key={index}
            className={`p-3 rounded-lg cursor-pointer transition-all duration-300 ${
              index === currentQuestionIndex
                ? 'bg-primary/10 border-l-4 border-primary'
                : answers[index]?.trim()
                ? 'bg-success/10 border-l-4 border-success'
                : 'bg-card/20 border-l-4 border-transparent hover:bg-card/40'
            }`}
            onClick={() => setCurrentQuestionIndex(index)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground/80 flex-1 mr-3">
                {question}
              </span>
              <div className="flex items-center space-x-2">
                {answers[index]?.trim() && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 bg-success rounded-full"
                  />
                )}
                <span className="text-xs text-muted-foreground">
                  {index + 1}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Help text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center text-sm text-muted-foreground"
      >
        Answer at least 2 questions to generate your personalized itinerary. 
        The more details you provide, the better we can tailor your trip!
      </motion.p>
    </motion.div>
  );
};

export default QuestionsStep;