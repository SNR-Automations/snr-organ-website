import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Briefcase, GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const LaunchChoiceModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleChoice = (choice) => {
    if (choice === 'business') {
      navigate('/contact');
    } else if (choice === 'academy') {
      navigate('/services/launchpad-academy');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <Card className="relative w-full max-w-2xl p-8 bg-card border-2 border-border">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-heading text-3xl font-bold">Choose Your Path</h2>
            <p className="text-muted-foreground">What would you like to explore today?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Business Option */}
            <Card
              onClick={() => handleChoice('business')}
              className="p-6 cursor-pointer hover:border-primary transition-all hover:shadow-lg group"
            >
              <div className="space-y-4 text-center">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Briefcase className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-bold">Business Solutions</h3>
                  <p className="text-sm text-muted-foreground">
                    AI automation workflows, custom SaaS products, and business automation services
                  </p>
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary-glow">
                  Get Started
                </Button>
              </div>
            </Card>

            {/* Academy Option */}
            <Card
              onClick={() => handleChoice('academy')}
              className="p-6 cursor-pointer hover:border-primary transition-all hover:shadow-lg group"
            >
              <div className="space-y-4 text-center">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <GraduationCap className="w-10 h-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-bold">SNR Academy</h3>
                  <p className="text-sm text-muted-foreground">
                    Learn AI automation from basics to breakthroughs - 5-hour live course for just ₹499
                  </p>
                </div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary-glow">
                  Enroll Now
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </Card>
    </div>
  );
};
