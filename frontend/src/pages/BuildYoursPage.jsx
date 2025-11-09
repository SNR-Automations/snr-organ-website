import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CallToAction } from '@/components/sections/CallToAction';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Zap, Globe, TrendingDown, Users, Rocket, GraduationCap } from 'lucide-react';

const BuildYoursPage = () => {
  const benefits = [
    { icon: Workflow, title: 'All-in-one Business OS', description: 'Everything you need in one place' },
    { icon: Zap, title: 'AI-Powered Automation', description: 'Intelligent systems that work 24/7' },
    { icon: Globe, title: 'Global-Ready SaaS Platform', description: 'Scale worldwide effortlessly' },
    { icon: TrendingDown, title: 'Cut costs, scale smarter', description: 'Up to 50% reduction in operational costs' },
    { icon: Users, title: 'Faster onboarding, Faster Growth', description: 'Get started in minutes, not months' },
    { icon: GraduationCap, title: 'Automation + Academy Advantage', description: 'Learn while you build' }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center space-y-6 animate-fade-in">
          <Badge
            variant="outline"
            className="px-4 py-2 text-sm border-primary/50 text-primary"
          >
            All-in-One SaaS
          </Badge>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold">
            SNR <span className="text-primary">SaaS</span>
          </h1>
          <p className="text-2xl text-foreground font-semibold">
            Built different. Built for scale.
          </p>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            On a Mission to build an all-in-one AI platform that replaces chaos with clarity for business leaders worldwide.
          </p>
        </div>
      </section>

      {/* Competitive Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              Competitive <span className="text-primary">Benefits</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Why SNR SaaS stands out from the competition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-bold">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SNR SaaS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 bg-gradient-to-br from-card to-muted border-primary/20">
              <div className="space-y-8">
                <div className="text-center">
                  <Rocket className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
                    The Platform That Grows With You
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    From startup to enterprise, SNR SaaS adapts to your needs
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-bold flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-2" />
                      For Startups
                    </h3>
                    <ul className="space-y-2 text-muted-foreground ml-7">
                      <li>• Quick setup and onboarding</li>
                      <li>• Affordable pricing tiers</li>
                      <li>• Essential automation tools</li>
                      <li>• Community support</li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-bold flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary mr-2" />
                      For Enterprises
                    </h3>
                    <ul className="space-y-2 text-muted-foreground ml-7">
                      <li>• Advanced customization</li>
                      <li>• Custom development solutions</li>
                      <li>• Dedicated support team</li>
                      <li>• Enterprise-grade security</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

const Workflow = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="8" height="8" x="3" y="3" rx="2" />
    <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    <rect width="8" height="8" x="13" y="13" rx="2" />
  </svg>
);

export default BuildYoursPage;
