import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, Loader2, Sparkles, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import DestinationStep from './travel/DestinationStep';
import QuestionsStep from './travel/QuestionsStep';
import ItineraryStep from './travel/ItineraryStep';

interface TravelData {
  destination: string;
  questions: string[];
  answers: string[];
  itinerary?: string;
}

const TravelPlanner = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [travelData, setTravelData] = useState<TravelData>({
    destination: '',
    questions: [],
    answers: []
  });
  const { toast } = useToast();

  const API_BASE = 'http://localhost:5000';

  const handleDestinationSubmit = async (destination: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/user_destination`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination })
      });

      const data = await response.json();
      
      if (data.success) {
        setTravelData(prev => ({
          ...prev,
          destination: data.destination,
          questions: data.questions
        }));
        setCurrentStep(1);
        toast({
          title: "Great choice! ✈️",
          description: "Let's plan your perfect trip with a few questions."
        });
      } else {
        throw new Error(data.error || 'Failed to fetch questions');
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Please make sure the server is running on localhost:5000"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionsSubmit = async (answers: string[]) => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/follow_up_response`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: travelData.destination,
          questions: travelData.questions,
          answers
        })
      });

      const data = await response.json();
      
      if (data.success) {
        setTravelData(prev => ({
          ...prev,
          answers,
          itinerary: data.itinerary
        }));
        setCurrentStep(2);
        toast({
          title: "Your itinerary is ready! 🗺️",
          description: "AI has crafted a personalized travel plan for you."
        });
      } else {
        throw new Error(data.error || 'Failed to generate itinerary');
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate your travel itinerary. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetPlanner = () => {
    setCurrentStep(0);
    setTravelData({
      destination: '',
      questions: [],
      answers: []
    });
  };

  const steps = [
    {
      title: "Where would you like to go?",
      description: "Tell us your dream destination"
    },
    {
      title: "A few quick questions",
      description: "Help us personalize your trip"
    },
    {
      title: "Your travel itinerary",
      description: "AI-crafted just for you"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero flex flex-col">
      {/* Header */}
      <header className="p-6 z-10">
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-2 rounded-xl bg-gradient-primary">
            <Plane className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-gradient">AI Travel Planner</h1>
        </motion.div>
      </header>

      {/* Progress Indicator */}
      <div className="px-6 mb-8">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                  ${index <= currentStep 
                    ? 'bg-gradient-primary text-primary-foreground' 
                    : 'bg-card border border-border text-muted-foreground'
                  }
                `}>
                  {index < currentStep ? '✓' : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`
                    h-0.5 w-20 mx-4
                    ${index < currentStep ? 'bg-gradient-primary' : 'bg-border'}
                  `} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-foreground mb-1">
              {steps[currentStep]?.title}
            </h2>
            <p className="text-muted-foreground">
              {steps[currentStep]?.description}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-6 pb-6">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <DestinationStep
                key="destination"
                onSubmit={handleDestinationSubmit}
                isLoading={isLoading}
              />
            )}
            
            {currentStep === 1 && (
              <QuestionsStep
                key="questions"
                questions={travelData.questions}
                onSubmit={handleQuestionsSubmit}
                isLoading={isLoading}
              />
            )}
            
            {currentStep === 2 && (
              <ItineraryStep
                key="itinerary"
                destination={travelData.destination}
                itinerary={travelData.itinerary || ''}
                onReset={resetPlanner}
              />
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default TravelPlanner;