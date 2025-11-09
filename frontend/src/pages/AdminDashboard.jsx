import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  BarChart3,
  Users,
  GraduationCap,
  MessageSquare,
  Calendar,
  DollarSign,
  TrendingUp,
  Activity
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  // Mock data - in production, fetch from backend
  const [stats, setStats] = useState({
    totalLeads: 47,
    academyEnrollments: 23,
    contactMessages: 15,
    revenue: 11477,
    conversionRate: 18.5
  });

  const [recentLeads, setRecentLeads] = useState([]);
  const [academyStudents, setAcademyStudents] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);

  useEffect(() => {
    // Load data from localStorage (mock)
    const leads = JSON.parse(localStorage.getItem('businessQuestionnaire') || '{}');
    const students = JSON.parse(localStorage.getItem('snrAcademyEnrollment') || '{}');
    const messages = JSON.parse(localStorage.getItem('contactFormSubmissions') || '[]');

    if (Object.keys(leads).length > 0) setRecentLeads([leads]);
    if (Object.keys(students).length > 0) setAcademyStudents([students]);
    setContactMessages(messages);
  }, []);

  const handleLogin = () => {
    // Simple password check - in production, use proper authentication
    if (password === 'snradmin2025') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 w-96 bg-card border-border">
          <h2 className="font-heading text-2xl font-bold mb-6 text-center">Admin Login</h2>
          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Enter admin password"
              className="w-full p-3 bg-background border border-border rounded-lg focus:border-primary"
            />
            <Button onClick={handleLogin} className="w-full bg-primary text-primary-foreground">
              Login
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary border-b border-border p-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="font-heading text-3xl font-bold">SNR Admin Dashboard</h1>
          <Button onClick={() => navigate('/')} variant="outline" className="border-primary text-primary">
            Back to Website
          </Button>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold text-primary">{stats.totalLeads}</p>
              </div>
              <Users className="w-10 h-10 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Academy Students</p>
                <p className="text-3xl font-bold text-primary">{stats.academyEnrollments}</p>
              </div>
              <GraduationCap className="w-10 h-10 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Messages</p>
                <p className="text-3xl font-bold text-primary">{stats.contactMessages}</p>
              </div>
              <MessageSquare className="w-10 h-10 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-3xl font-bold text-primary">₹{stats.revenue}</p>
              </div>
              <DollarSign className="w-10 h-10 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversion</p>
                <p className="text-3xl font-bold text-primary">{stats.conversionRate}%</p>
              </div>
              <TrendingUp className="w-10 h-10 text-primary opacity-50" />
            </div>
          </Card>
        </div>

        {/* Detailed Data */}
        <Tabs defaultValue="leads" className="space-y-6">
          <TabsList className="bg-secondary">
            <TabsTrigger value="leads">Business Leads</TabsTrigger>
            <TabsTrigger value="students">Academy Students</TabsTrigger>
            <TabsTrigger value="messages">Contact Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="leads">
            <Card className="p-6 bg-card border-border">
              <h3 className="font-heading text-xl font-bold mb-4">Business Leads</h3>
              {recentLeads.length > 0 ? (
                <div className="space-y-4">
                  {recentLeads.map((lead, index) => (
                    <div key={index} className="p-4 bg-secondary rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><strong>Industry:</strong> {lead.industry}</div>
                        <div><strong>Team Size:</strong> {lead.teamSize}</div>
                        <div><strong>Budget:</strong> {lead.budget}</div>
                        <div><strong>Timeline:</strong> {lead.timeline}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No business leads yet</p>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="students">
            <Card className="p-6 bg-card border-border">
              <h3 className="font-heading text-xl font-bold mb-4">Academy Students</h3>
              {academyStudents.length > 0 ? (
                <div className="space-y-4">
                  {academyStudents.map((student, index) => (
                    <div key={index} className="p-4 bg-secondary rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div><strong>Name:</strong> {student.name}</div>
                        <div><strong>Email:</strong> {student.email}</div>
                        <div><strong>Phone:</strong> {student.phone}</div>
                        <div><strong>Education:</strong> {student.education}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No academy enrollments yet</p>
              )}
            </Card>
          </TabsContent>

          <TabsContent value="messages">
            <Card className="p-6 bg-card border-border">
              <h3 className="font-heading text-xl font-bold mb-4">Contact Messages</h3>
              {contactMessages.length > 0 ? (
                <div className="space-y-4">
                  {contactMessages.map((msg, index) => (
                    <div key={index} className="p-4 bg-secondary rounded-lg">
                      <div className="space-y-2 text-sm">
                        <div><strong>Name:</strong> {msg.name}</div>
                        <div><strong>Email:</strong> {msg.email}</div>
                        <div><strong>Phone:</strong> {msg.mobile}</div>
                        <div><strong>Message:</strong> {msg.message}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No contact messages yet</p>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
