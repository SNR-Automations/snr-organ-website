import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CallToAction } from '@/components/sections/CallToAction';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Workflow, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const benefits = [
    { icon: CheckCircle, text: '80% of tasks auto-executed by AI' },
    { icon: CheckCircle, text: 'One SaaS dashboard = total clarity' },
    { icon: CheckCircle, text: 'Costs cut by up to 50% with efficiency' },
    { icon: CheckCircle, text: 'Teams focus on innovation & growth' },
    { icon: CheckCircle, text: '3x faster response with AI workflows' },
    { icon: CheckCircle, text: 'Unified data insights in real time' }
  ];

  const problems = [
    { icon: XCircle, text: '35% of time lost in manual tasks' },
    { icon: XCircle, text: '6+ disconnected tools → chaos' },
    { icon: XCircle, text: 'Rising operational costs (up to 45%)' },
    { icon: XCircle, text: 'Teams stuck in repetitive workflows' },
    { icon: XCircle, text: 'Missed customer opportunities' },
    { icon: XCircle, text: 'Data silos slowing decisions' }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background -z-10" />
        
        <div className="container mx-auto text-center space-y-8 animate-fade-in">
          <Badge
            variant="outline"
            className="px-4 py-2 text-sm border-primary/50 text-primary hover:bg-primary/10 transition-colors"
          >
            All-in-One Launchpad
          </Badge>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight max-w-5xl mx-auto">
            Every <span className="text-primary">LEGEND</span> begins small.
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            This is your all-in-one launchpad.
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
      </section>

      {/* What We Do Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">What We Do</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Two powerful solutions to transform your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Automate Tasks */}
            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group flex flex-col">
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">AUTOMATE TASKS</h3>
                <p className="text-muted-foreground leading-relaxed">
                  AI-powered automation that removes/eliminates repetitive work and saves you back valuable time.
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                className="mt-auto border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all group-hover:shadow-glow"
              >
                <Link to="/services/automate-tasks">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </Card>

            {/* All-in-One SaaS */}
            <Card className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group flex flex-col">
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Workflow className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-2xl font-bold mb-3">ALL-IN-ONE SAAS</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A single smart dashboard to manage, streamline, and scale businesses.
                </p>
              </div>
              <Button
                asChild
                variant="outline"
                className="mt-auto border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all group-hover:shadow-glow"
              >
                <Link to="/build-yours">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* We Automate and Elevate Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              We <span className="text-primary">AUTOMATE</span> and <span className="text-primary">ELEVATE</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Without Automation */}
            <div className="space-y-6 flex flex-col items-center text-center">
              <h3 className="font-heading text-2xl font-bold text-destructive flex items-center justify-center">
                <XCircle className="mr-2" /> Without Automation
              </h3>
              <div className="space-y-4 max-w-md">
                {problems.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 text-muted-foreground">
                    <item.icon className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
                    <p className="text-left">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* With SNR Automations */}
            <div className="space-y-6 flex flex-col items-center text-center">
              <h3 className="font-heading text-2xl font-bold text-primary flex items-center justify-center">
                <CheckCircle className="mr-2" /> With SNR AUTOMATIONS
              </h3>
              <div className="space-y-4 max-w-md">
                {benefits.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 text-foreground">
                    <item.icon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-left">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default HomePage;
