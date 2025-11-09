import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CallToAction } from '@/components/sections/CallToAction';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Target, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center space-y-6 animate-fade-in">
          <h1 className="font-heading text-5xl sm:text-6xl font-bold">
            About <span className="text-primary">SNR AUTOMATIONS</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Innovation that works for You.
          </p>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="container mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-slide-in-left">
                <div>
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-2">
                    I'm <span className="text-primary">S N Rathnadevi</span>,
                  </h2>
                  <p className="text-xl text-primary font-semibold">Founder & CEO</p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  I am a visionary entrepreneur and lifelong learner, Passionate about blending technology with purpose. 
                  I am on a mission to create AI-driven solutions that empower people and transform businesses worldwide.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary-glow font-semibold"
                  >
                    <Link to="/services">DISCOVER</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <Link to="/contact">JOIN MY MISSION</Link>
                  </Button>
                </div>
              </div>

              <div className="animate-slide-in-right">
                <div className="relative aspect-square rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl">
                  <img
                    src="https://customer-assets.emergentagent.com/job_9f10ed26-d832-4e0e-83ab-d47fdb9dd326/artifacts/twonsj5y_snrsnrsnr.jpg"
                    alt="S.N. Rathnadevi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              Building what the <span className="text-primary">WORLD</span> Needs Next...
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Mission */}
            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold">My Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Building an all-in-one AI platform that replaces chaos with clarity for business leaders worldwide.
                </p>
              </div>
            </Card>

            {/* Vision */}
            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold">My Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To create a future where AI and automation empower every student, founder and business to scale without limits - 
                  a world where intelligence is accessible, work is effortless, and innovation knows no boundaries.
                </p>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary-glow font-semibold group"
            >
              <Link to="/contact">
                JOIN WITH ME
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default AboutPage;
