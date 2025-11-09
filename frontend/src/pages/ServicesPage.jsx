import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CallToAction } from '@/components/sections/CallToAction';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Workflow, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
  const industries = [
    'Financial Advisors & Investment Firms',
    'Real Estate Agencies',
    'Healthcare & Wellness Clinics',
    'Legal & Compliance Services',
    'Marketing & Advertising Agencies',
    'Luxury Travel Hospitality',
    'E-commerce Brands',
    'SaaS & IT Companies',
    'Coaching & Online Education',
    'Recruitment & HR Tech'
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
            Our Services
          </Badge>
          <h1 className="font-heading text-5xl sm:text-6xl font-bold">
            Transformative <span className="text-primary">Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Two powerful offerings designed to revolutionize how you work
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Automate Tasks */}
            <Card className="p-10 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group flex flex-col">
              <div className="mb-6">
                <div className="w-20 h-20 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-heading text-3xl font-bold mb-4">AUTOMATE TASKS</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  AI-powered automation that removes/eliminates repetitive work and saves you back valuable time.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Lead Capture & Qualification
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Client Onboarding
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Appointment Scheduling
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    24/7 Customer Support
                  </li>
                </ul>
              </div>
              <Button
                asChild
                className="mt-auto bg-primary text-primary-foreground hover:bg-primary-glow font-semibold group-hover:shadow-glow"
              >
                <Link to="/services/automate-tasks">
                  Explore Automation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </Card>

            {/* All-in-One SaaS */}
            <Card className="p-10 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group flex flex-col">
              <div className="mb-6">
                <div className="w-20 h-20 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Workflow className="w-10 h-10 text-primary" />
                </div>
                <h3 className="font-heading text-3xl font-bold mb-4">ALL-IN-ONE SAAS</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A single smart dashboard to manage, streamline, and scale businesses.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    All-in-one Business OS
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    AI-Powered Automation
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Global-Ready SaaS Platform
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    Cut costs, scale smarter
                  </li>
                </ul>
              </div>
              <Button
                asChild
                className="mt-auto bg-primary text-primary-foreground hover:bg-primary-glow font-semibold group-hover:shadow-glow"
              >
                <Link to="/build-yours">
                  Build Your Platform <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold">
              Industries We <span className="text-primary">Serve</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We design automation systems tailored for:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-full px-6 py-4 text-center hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <p className="text-sm font-medium">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
      <Footer />
    </div>
  );
};

export default ServicesPage;
