import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BookOpen, Video, Award, Calendar, CheckCircle2, Play, Lock, Download } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const LMSPortal = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isEnrolled] = useState(true); // Mock enrollment status
  const [courseProgress] = useState(45); // Mock progress

  useEffect(() => {
    if (!loading) {
      if (!user) {
        toast.error('Please login to access the LMS');
        navigate('/');
      } else if (!user.is_paid && !user.is_admin) {
        toast.error('Please complete payment to access the LMS');
        navigate('/services/launchpad-academy');
      }
    }
  }, [user, loading, navigate]);

  const modules = [
    {
      id: 1,
      title: 'Introduction to AI & Automation',
      duration: '45 mins',
      completed: true,
      lessons: [
        { title: 'What is AI?', duration: '15 mins', completed: true },
        { title: 'Types of Automation', duration: '20 mins', completed: true },
        { title: 'Real-world Applications', duration: '10 mins', completed: true }
      ]
    },
    {
      id: 2,
      title: 'Building Your First AI Workflow',
      duration: '60 mins',
      completed: false,
      current: true,
      lessons: [
        { title: 'Choosing the Right Tools', duration: '20 mins', completed: true },
        { title: 'Setting Up Your Workspace', duration: '15 mins', completed: false },
        { title: 'Creating Your First Automation', duration: '25 mins', completed: false }
      ]
    },
    {
      id: 3,
      title: 'Advanced Automation Techniques',
      duration: '75 mins',
      completed: false,
      lessons: [
        { title: 'Integration Strategies', duration: '30 mins', completed: false },
        { title: 'Error Handling', duration: '20 mins', completed: false },
        { title: 'Optimization Tips', duration: '25 mins', completed: false }
      ]
    },
    {
      id: 4,
      title: 'Hands-on Project',
      duration: '90 mins',
      completed: false,
      lessons: [
        { title: 'Project Brief', duration: '10 mins', completed: false },
        { title: 'Implementation', duration: '60 mins', completed: false },
        { title: 'Testing & Deployment', duration: '20 mins', completed: false }
      ]
    }
  ];

  const resources = [
    { title: 'AI Fundamentals Guide.pdf', size: '2.4 MB', type: 'PDF' },
    { title: 'Automation Tools Comparison.xlsx', size: '1.1 MB', type: 'Excel' },
    { title: 'Code Snippets Library.zip', size: '5.8 MB', type: 'ZIP' },
    { title: 'Best Practices Checklist.pdf', size: '890 KB', type: 'PDF' }
  ];

  if (loading || !user || (!user.is_paid && !user.is_admin)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <Badge className="mb-4 bg-primary text-primary-foreground">SNR Academy</Badge>
              <h1 className="font-heading text-4xl font-bold mb-2">AI & Automation Mastery</h1>
              <p className="text-muted-foreground">Your Learning Journey</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground mb-2">Course Progress</p>
              <div className="flex items-center space-x-3">
                <Progress value={courseProgress} className="w-32 h-2" />
                <span className="text-2xl font-bold text-primary">{courseProgress}%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Tabs defaultValue="modules" className="space-y-6">
            <TabsList className="bg-secondary">
              <TabsTrigger value="modules"><BookOpen className="w-4 h-4 mr-2" />Modules</TabsTrigger>
              <TabsTrigger value="resources"><Download className="w-4 h-4 mr-2" />Resources</TabsTrigger>
              <TabsTrigger value="certificate"><Award className="w-4 h-4 mr-2" />Certificate</TabsTrigger>
              <TabsTrigger value="schedule"><Calendar className="w-4 h-4 mr-2" />Schedule</TabsTrigger>
            </TabsList>

            {/* Modules Tab */}
            <TabsContent value="modules">
              <div className="space-y-4">
                {modules.map((module) => (
                  <Card key={module.id} className="p-6 bg-card border-border hover:border-primary/50 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          module.completed ? 'bg-primary/10' : module.current ? 'bg-primary/20' : 'bg-muted'
                        }`}>
                          {module.completed ? (
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                          ) : module.current ? (
                            <Play className="w-6 h-6 text-primary" />
                          ) : (
                            <Lock className="w-6 h-6 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-heading text-xl font-bold mb-1">{module.title}</h3>
                          <p className="text-sm text-muted-foreground">{module.duration}</p>
                        </div>
                      </div>
                      {module.completed && (
                        <Badge className="bg-primary/10 text-primary">Completed</Badge>
                      )}
                      {module.current && (
                        <Badge className="bg-primary text-primary-foreground">In Progress</Badge>
                      )}
                    </div>

                    <div className="space-y-2 ml-16">
                      {module.lessons.map((lesson, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center space-x-3">
                            {lesson.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-primary" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                            )}
                            <span className="text-sm">{lesson.title}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>

                    {module.current && (
                      <Button className="mt-4 ml-16 bg-primary text-primary-foreground hover:bg-primary-glow">
                        <Play className="w-4 h-4 mr-2" />
                        Continue Learning
                      </Button>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Resources Tab */}
            <TabsContent value="resources">
              <Card className="p-6 bg-card border-border">
                <h3 className="font-heading text-2xl font-bold mb-6">Course Materials</h3>
                <div className="space-y-3">
                  {resources.map((resource, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-secondary rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Download className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{resource.title}</p>
                          <p className="text-xs text-muted-foreground">{resource.size} • {resource.type}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="border-primary text-primary">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Certificate Tab */}
            <TabsContent value="certificate">
              <Card className="p-8 bg-card border-border text-center">
                <Award className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">Course Certificate</h3>
                <p className="text-muted-foreground mb-6">
                  Complete all modules to receive your automatically generated certificate
                </p>
                <Progress value={courseProgress} className="max-w-md mx-auto mb-4" />
                <p className="text-sm text-muted-foreground mb-6">
                  {courseProgress}% Complete • {100 - courseProgress}% remaining
                </p>
                <Button disabled className="bg-muted text-muted-foreground cursor-not-allowed">
                  <Lock className="w-4 h-4 mr-2" />
                  Complete Course to Unlock
                </Button>
              </Card>
            </TabsContent>

            {/* Schedule Tab */}
            <TabsContent value="schedule">
              <Card className="p-6 bg-card border-border">
                <h3 className="font-heading text-2xl font-bold mb-6">Live Session Schedule</h3>
                <div className="space-y-4">
                  <div className="p-6 bg-secondary rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-lg">Next Live Session</h4>
                        <p className="text-primary text-xl font-bold mt-2">This Sunday, 10:00 AM - 3:00 PM</p>
                      </div>
                      <Calendar className="w-12 h-12 text-primary" />
                    </div>
                    <p className="text-muted-foreground mb-4">Join us for hands-on learning and live Q&A</p>
                    <Button className="bg-primary text-primary-foreground hover:bg-primary-glow">
                      <Video className="w-4 h-4 mr-2" />
                      Join WhatsApp Community
                    </Button>
                  </div>

                  <div className="p-6 bg-secondary rounded-lg">
                    <h4 className="font-semibold text-lg mb-4">Course Schedule</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Week 1: AI Fundamentals & Introduction</li>
                      <li>• Week 2: Building Automation Workflows</li>
                      <li>• Week 3: Advanced Techniques & Integration</li>
                      <li>• Week 4: Hands-on Project & Certification</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LMSPortal;
