import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CallToAction } from '@/components/sections/CallToAction';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  UserPlus,
  Calendar,
  Bell,
  FileText,
  CreditCard,
  Mail,
  MessageSquare,
  BarChart3,
  Workflow,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AutomateTasksPage = () => {
  const automationFeatures = [
    {
      icon: Users,
      title: 'Lead Capture & Qualification',
      description: 'Never lose potential clients, automate inquiries into ready-to-close leads.'
    },
    {
      icon: UserPlus,
      title: 'Client Onboarding',
      description: 'Personalized first impressions that build trust.'
    },
    {
      icon: Calendar,
      title: 'Appointment Scheduling',
      description: 'No more back-and-forth - instant, error-free booking.'
    },
    {
      icon: Bell,
      title: 'Follow-ups & Reminders',
      description: 'Stay top-of-mind with zero manual effort.'
    },
    {
      icon: FileText,
      title: 'Document & Data Management',
      description: 'Automate contracts, reports and records for accuracy.'
    },
    {
      icon: CreditCard,
      title: 'Payments & Invoicing',
      description: 'Faster, transparent transactions without manual tracking.'
    },
    {
      icon: Mail,
      title: 'Marketing & Email Campaigns',
      description: 'Personalized engagement that converts at scale.'
    },
    {
      icon: MessageSquare,
      title: 'Customer Support & Chatbots',
      description: '24/7 responses without hiring extra staff.'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Real-time dashboards for data-driven decisions.'
    },
    {
      icon: Workflow,
      title: 'Team Workflow Automation',
      description: 'Free your team from repetitive admin, focus on growth.'
    }
  ];

  const benefits = [
    { title: 'Save Time', description: 'Eliminate hours of repetitive tasks daily.' },
    { title: 'Scale Faster', description: 'Grow without hiring more staff.' },
    { title: 'Deliver Consistency', description: 'High-quality service, every single time.' },
    { title: 'Cut Costs', description: 'Reduce overhead and manual errors.' },
    { title: 'Boost Revenue', description: 'Convert more leads into paying clients.' },
    { title: 'Enhance Experience', description: 'Happier clients, smoother operations.' }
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
            Automate Tasks
          </Badge>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold">
            What We <span className="text-primary">Automate</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            AI-powered automation that removes repetitive work and saves you valuable time
          </p>
        </div>
      </section>

      {/* Automation Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {automationFeatures.map((feature, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary-glow font-semibold group"
            >
              <Link to="/contact">
                Let's Automate
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why We Automate */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              Why We <span className="text-primary">Automate</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The transformative benefits of automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 text-center"
              >
                <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary-glow font-semibold"
            >
              <Link to="/contact">Let's Build</Link>
            </Button>
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default AutomateTasksPage;
