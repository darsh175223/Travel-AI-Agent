import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sparkles, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

interface DestinationStepProps {
  onSubmit: (destination: string) => void;
  isLoading: boolean;
}

const DestinationStep = ({ onSubmit, isLoading }: DestinationStepProps) => {
  const [destination, setDestination] = useState('');

  const popularDestinations = [
    { name: 'Tokyo, Japan', icon: '🏯' },
    { name: 'Paris, France', icon: '🗼' },
    { name: 'New York, USA', icon: '🏙️' },
    { name: 'Bali, Indonesia', icon: '🏝️' },
    { name: 'London, UK', icon: '🏰' },
    { name: 'Rome, Italy', icon: '🏛️' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      onSubmit(destination.trim());
    }
  };

  const handlePopularDestination = (dest: string) => {
    setDestination(dest);
    onSubmit(dest);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <Card className="glass-card border-0 p-8 text-center">
        <CardContent className="space-y-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center"
          >
            <MapPin className="h-10 w-10 text-primary-foreground animate-floating" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-gradient mb-4">
              Plan Your Perfect Adventure
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Let our AI travel assistant create a personalized itinerary tailored to your preferences, 
              budget, and interests. Where do you want to explore next?
            </p>
          </motion.div>

          {/* Search Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-4 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="e.g. Tokyo, Japan or Southeast Asia backpacking..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="pl-12 pr-4 py-6 text-lg bg-card/50 border-border/50 focus:border-primary focus:bg-card/80 transition-all duration-300"
                disabled={isLoading}
              />
            </div>
            
            <Button 
              type="submit" 
              size="lg"
              disabled={!destination.trim() || isLoading}
              className="w-full py-6 text-lg bg-gradient-primary hover:shadow-glow transition-all duration-300"
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="mr-2"
                  >
                    <Sparkles className="h-5 w-5" />
                  </motion.div>
                  Creating questions...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Plan My Trip
                </>
              )}
            </Button>
          </motion.form>
        </CardContent>
      </Card>

      {/* Popular Destinations */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold text-center text-foreground">
          Or choose a popular destination
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {popularDestinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <Card 
                className="glass-card hover:glass cursor-pointer hover-lift group"
                onClick={() => handlePopularDestination(dest.name)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {dest.icon}
                  </div>
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {dest.name}
                  </h4>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DestinationStep;