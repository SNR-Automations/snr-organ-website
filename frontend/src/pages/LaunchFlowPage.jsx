import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Briefcase, GraduationCap, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const LaunchFlowPage = () => {
  const navigate = useNavigate();
  const [flowType, setFlowType] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [showContactForm, setShowContactForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const businessQuestions = [
    {
      id: 'industry',
      question: 'What industry is your business in?',
      options: [
        'Financial Services & Investment',
        'Real Estate',
        'Healthcare & Wellness',
        'Legal & Compliance',
        'Marketing & Advertising',
        'E-commerce & Retail',
        'SaaS & Technology',
        'Education & Training',
        'Other'
      ]
    },
    {
      id: 'teamSize',
      question: 'What is your current team size?',
      options: ['Solo (Just me)', '2-10 people', '11-50 people', '51-200 people', '200+ people']
    },
    {
      id: 'automationGoal',
      question: 'What is your primary automation goal?',
      options: [
        'Lead generation and qualification',
        'Customer support automation',
        'Marketing and email campaigns',
        'Sales process automation',
        'Operations and workflow management',
        'Data management and reporting',
        'All of the above'
      ]
    },
    {
      id: 'currentChallenges',
      question: 'What is your biggest challenge right now?',
      options: [
        'Too much manual work',
        'Disconnected tools and systems',
        'High operational costs',
        'Slow response to customers',
        'Difficulty scaling the business',
        'Data silos and lack of insights'
      ]
    },
    {
      id: 'toolsUsed',
      question: 'How many tools/software do you currently use?',
      options: ['1-3 tools', '4-6 tools', '7-10 tools', '10+ tools', 'Not sure']
    },
    {
      id: 'monthlyRevenue',
      question: 'What is your approximate monthly revenue?',
      options: [
        'Pre-revenue/Just starting',
        'Under ₹5 lakhs',
        '₹5-20 lakhs',
        '₹20-50 lakhs',
        '₹50 lakhs+'
      ]
    },
    {
      id: 'timeline',
      question: 'When do you want to implement automation?',
      options: ['Immediately', 'Within 1 month', 'Within 3 months', '3-6 months', 'Just exploring']
    },
    {
      id: 'budget',
      question: 'What is your monthly budget for automation?',
      options: [
        'Under ₹25,000',
        '₹25,000 - ₹50,000',
        '₹50,000 - ₹1,00,000',
        '₹1,00,000 - ₹2,50,000',
        '₹2,50,000+'
      ]
    },
    {
      id: 'priority',
      question: 'What matters most to you?',
      options: [
        'Saving time',
        'Reducing costs',
        'Improving customer experience',
        'Scaling faster',
        'Better data insights',
        'All of the above'
      ]
    },
    {
      id: 'support',
      question: 'What level of support do you need?',
      options: [
        'Full done-for-you service',
        'Guided implementation with support',
        'Self-service with documentation',
        'Training and consultation only'
      ]
    }
  ];

  const handleFlowSelection = (type) => {
    setFlowType(type);
    if (type === 'academy') {
      navigate('/services/launchpad-academy');
    }
  };

  const handleAnswer = (answer) => {
    setAnswers({ ...answers, [businessQuestions[currentQuestion].id]: answer });
  };

  const handleNext = () => {
    if (!answers[businessQuestions[currentQuestion].id]) {
      toast.error('Please select an option to continue');
      return;
    }
    if (currentQuestion < businessQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      setFlowType(null);
    }
  };

  const handleSubmit = () => {
    // Show contact form to collect user details
    setShowContactForm(true);
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || '';
      
      const submission = {
        ...userDetails,
        flow_type: flowType === 'workflow' ? 'AI Workflow' : 'SaaS Product',
        answers: answers
      };

      const response = await fetch(`${backendUrl}/api/launch/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submission),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Submission failed');
      }

      toast.success('Thank you! Your details have been sent. We\'ll contact you within 24 hours.');
      
      // Reset and navigate
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Submission error:', error);
      toast.error(error.message || 'Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((currentQuestion + 1) / businessQuestions.length) * 100;

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="container mx-auto max-w-4xl">
          {!flowType ? (
            // Flow Selection
            <div className="space-y-8 animate-fade-in">
              <div className="text-center space-y-4">
                <h1 className="font-heading text-4xl sm:text-5xl font-bold">
                  Let's <span className="text-primary">Launch</span> Your Journey
                </h1>
                <p className="text-lg text-muted-foreground">
                  Choose what you're here for
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-12">
                <Card
                  onClick={() => handleFlowSelection('business')}
                  className="p-8 bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer group hover:shadow-glow"
                >
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Briefcase className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="font-heading text-2xl font-bold">For Business</h3>
                      <p className="text-muted-foreground">
                        Get AI automation workflows and SaaS solutions for your business
                      </p>
                    </div>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary-glow">
                      Start Business Journey
                    </Button>
                  </div>
                </Card>

                <Card
                  onClick={() => handleFlowSelection('academy')}
                  className="p-8 bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer group hover:shadow-glow"
                >
                  <div className="space-y-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="font-heading text-2xl font-bold">For Learning</h3>
                      <p className="text-muted-foreground">
                        Join SNR Academy to master AI and automation
                      </p>
                    </div>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary-glow">
                      Join Academy
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          ) : (
            // Business Questionnaire
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-primary text-primary">
                    Question {currentQuestion + 1} of {businessQuestions.length}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <Card className="p-8 bg-card border-border">
                <div className="space-y-8">
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold">
                    {businessQuestions[currentQuestion].question}
                  </h2>

                  <RadioGroup
                    value={answers[businessQuestions[currentQuestion].id]}
                    onValueChange={handleAnswer}
                    className="space-y-3"
                  >
                    {businessQuestions[currentQuestion].options.map((option, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-4 border border-border rounded-lg hover:border-primary transition-all cursor-pointer"
                      >
                        <RadioGroupItem value={option} id={`option-${index}`} />
                        <Label
                          htmlFor={`option-${index}`}
                          className="flex-1 cursor-pointer text-foreground"
                        >
                          {option}
                        </Label>
                        {answers[businessQuestions[currentQuestion].id] === option && (
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        )}
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </Card>

              <div className="flex justify-between">
                <Button
                  onClick={handleBack}
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  className="bg-primary text-primary-foreground hover:bg-primary-glow"
                >
                  {currentQuestion < businessQuestions.length - 1 ? 'Next' : 'Submit'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <Card className="w-full max-w-md p-8 bg-card border-border">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="font-heading text-2xl font-bold">Almost There!</h2>
                <p className="text-muted-foreground">Share your contact details so we can reach you</p>
              </div>

              <form onSubmit={handleFinalSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={userDetails.name}
                    onChange={(e) => setUserDetails({ ...userDetails, name: e.target.value })}
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={userDetails.email}
                    onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="9876543210"
                    value={userDetails.phone}
                    onChange={(e) => setUserDetails({ ...userDetails, phone: e.target.value })}
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company Name *</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Your company"
                    value={userDetails.company}
                    onChange={(e) => setUserDetails({ ...userDetails, company: e.target.value })}
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowContactForm(false)}
                    className="flex-1 border-border"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary-glow"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default LaunchFlowPage;
