import { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  Camera, 
  Utensils, 
  Bed, 
  Plane,
  RefreshCw,
  Download,
  Share,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

interface ItineraryStepProps {
  destination: string;
  itinerary: string;
  onReset: () => void;
}

const ItineraryStep = ({ destination, itinerary, onReset }: ItineraryStepProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Header */}
      <Card className="glass-card border-0">
        <CardHeader className="text-center pb-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto w-16 h-16 bg-gradient-primary rounded-3xl flex items-center justify-center mb-4"
          >
            <MapPin className="h-8 w-8 text-primary-foreground" />
          </motion.div>
          
          <CardTitle className="text-3xl font-bold text-gradient mb-2">
            Your Personalized Itinerary
          </CardTitle>
          <p className="text-xl text-foreground font-medium">
            {destination}
          </p>
          <p className="text-muted-foreground">
            Crafted by AI • Tailored for you
          </p>
        </CardHeader>

        <CardContent>
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Button 
              variant="outline"
              onClick={onReset}
              className="bg-card/50 border-border hover:bg-card"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Plan Another Trip
            </Button>
            <Button 
              variant="outline"
              className="bg-card/50 border-border hover:bg-card"
            >
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button 
              variant="outline"
              className="bg-card/50 border-border hover:bg-card"
            >
              <Share className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Itinerary Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <Card className="glass-card border-0 overflow-hidden hover-lift">
          <CardHeader className="bg-gradient-primary/10">
            <CardTitle className="flex items-center gap-3 text-lg">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-foreground">Travel Itinerary</span>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="pt-6">
            <div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground/90 prose-strong:text-foreground prose-li:text-foreground/90 prose-ul:space-y-1 prose-ol:space-y-1">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-2xl font-bold text-foreground mb-4 mt-6 first:mt-0">{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-xl font-semibold text-foreground mb-3 mt-5 first:mt-0">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-lg font-medium text-foreground mb-2 mt-4 first:mt-0">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-foreground/90 mb-4 leading-relaxed">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="space-y-2 mb-4 pl-6">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="space-y-2 mb-4 pl-6">{children}</ol>
                  ),
                  li: ({ children }) => (
                    <li className="text-foreground/90 relative">
                      <span className="absolute -left-6 text-primary">•</span>
                      {children}
                    </li>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-foreground">{children}</strong>
                  ),
                  em: ({ children }) => (
                    <em className="italic text-foreground/80">{children}</em>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-primary/30 pl-4 my-4 bg-card/50 py-2 rounded-r">
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {itinerary}
              </ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center py-8"
      >
        <Card className="glass-card border-0 max-w-md mx-auto">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex justify-center">
                <Badge variant="secondary" className="bg-gradient-primary/20 text-primary border-primary/30">
                  Powered by AI
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                This itinerary was generated using advanced AI technology. 
                Remember to check current travel requirements and book accommodations in advance.
              </p>
              <Separator />
              <p className="text-xs text-muted-foreground">
                Have an amazing trip! 🌟
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default ItineraryStep;