import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-secondary via-muted to-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Ready to <span className="text-primary">launch yours?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground">
            JOIN WITH SNR AUTOMATIONS<br />
            <span className="text-foreground font-medium">Smarter work, Bigger Impact.</span>
          </p>

          <div className="pt-4">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary-glow text-lg px-8 py-6 font-semibold transition-all duration-300 hover:shadow-glow group"
            >
              <Link to="/contact">
                Let's LAUNCH
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
