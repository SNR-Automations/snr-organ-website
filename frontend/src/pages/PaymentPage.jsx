import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [copied, setCopied] = useState(false);
  
  const upiId = 'snrathnadevi-3@okaxis';
  const amount = '499';
  
  // Get student data from navigation state
  const studentData = location.state?.studentData;

  useEffect(() => {
    if (!studentData) {
      toast.error('No enrollment data found');
      navigate('/contact');
    }
  }, [studentData, navigate]);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentComplete = () => {
    toast.success('Thank you! We will verify your payment and contact you soon.');
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (!studentData) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen bg-secondary">
        <div className="container mx-auto max-w-2xl">
          <div className="space-y-8 animate-fade-in">
            {/* Back Button */}
            <Button
              onClick={() => navigate(-1)}
              variant="ghost"
              className="text-foreground hover:text-primary"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            {/* Payment Instructions Card */}
            <Card className="p-8 bg-card border-2 border-primary/20">
              <div className="text-center space-y-6">
                <div className="space-y-2">
                  <h1 className="font-heading text-3xl font-bold">Complete Payment</h1>
                  <p className="text-muted-foreground">Please complete your payment using UPI</p>
                </div>

                {/* Divider */}
                <div className="border-t border-border"></div>

                {/* Amount */}
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-6xl">💰</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="text-5xl font-bold text-primary">₹{amount}</p>
                </div>

                {/* Divider */}
                <div className="border-t border-border"></div>

                {/* UPI ID */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-6xl">📱</span>
                  </div>
                  <p className="text-sm text-muted-foreground">UPI ID</p>
                  <div className="flex items-center justify-center gap-2 p-4 bg-muted rounded-lg">
                    <code className="text-xl font-mono font-bold break-all">{upiId}</code>
                    <Button
                      onClick={() => copyToClipboard(upiId)}
                      variant="ghost"
                      size="sm"
                      className="shrink-0"
                    >
                      {copied ? (
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      ) : (
                        <Copy className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-border"></div>

                {/* Instructions */}
                <div className="space-y-4 text-left bg-muted/50 p-6 rounded-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-2xl">ℹ️</span>
                    <div className="space-y-2">
                      <p className="font-semibold">After Payment:</p>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                        <li>Take a screenshot of payment confirmation</li>
                        <li>Send screenshot via email to: <strong className="text-foreground">snrautomations3@gmail.com</strong></li>
                        <li>Include your name: <strong className="text-foreground">{studentData.name}</strong></li>
                        <li>We will verify and contact you within 24 hours</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* Enrollment Details */}
                <div className="space-y-2 text-left bg-primary/5 p-6 rounded-lg border border-primary/20">
                  <p className="font-semibold text-sm text-muted-foreground">Enrollment Details:</p>
                  <div className="space-y-1 text-sm">
                    <p><strong>Name:</strong> {studentData.name}</p>
                    <p><strong>Email:</strong> {studentData.email}</p>
                    <p><strong>Phone:</strong> {studentData.phone}</p>
                  </div>
                </div>

                {/* Confirmation Button */}
                <Button
                  onClick={handlePaymentComplete}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary-glow font-semibold py-6 text-lg"
                >
                  I've Completed Payment
                </Button>

                <p className="text-xs text-muted-foreground">
                  By completing payment, you agree to our terms and conditions
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PaymentPage;
