import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RefreshCw } from 'lucide-react';

const RefundPolicyPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 space-y-4">
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 text-primary">
              Refund Policy
            </Badge>
            <h1 className="font-heading text-5xl font-bold">Refund Policy</h1>
            <p className="text-lg text-muted-foreground">
              Last updated: January 31, 2025
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <div className="space-y-6 text-muted-foreground">
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">1. SNR Academy Refund Policy</h2>
                <p className="mb-3">
                  For our SNR Academy courses (₹499):
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Before Course Start:</strong> Full refund if cancellation is made at least 48 hours before the scheduled class</li>
                  <li><strong>Within 24-48 hours:</strong> 50% refund of the course fee</li>
                  <li><strong>Less than 24 hours:</strong> No refund available</li>
                  <li><strong>After Course Start:</strong> No refund once the live session has begun</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">2. Automation Services Refund Policy</h2>
                <p className="mb-3">
                  For AI automation and SaaS development services:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Before Work Begins:</strong> Full refund if project is cancelled before work commences</li>
                  <li><strong>During Development:</strong> Refunds are calculated based on work completed (pro-rata basis)</li>
                  <li><strong>After Delivery:</strong> No refunds after final deliverables are accepted</li>
                  <li><strong>Unsatisfactory Work:</strong> We will work with you to resolve issues before considering refunds</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">3. SaaS Subscription Refunds</h2>
                <p className="mb-3">
                  For monthly or annual SaaS subscriptions:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>First 7 Days:</strong> Full refund available if you're not satisfied (money-back guarantee)</li>
                  <li><strong>After 7 Days:</strong> No refunds for partial month/year usage</li>
                  <li><strong>Cancellation:</strong> You can cancel anytime; service continues until end of billing period</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">4. How to Request a Refund</h2>
                <p className="mb-3">To request a refund:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Email us at snrautomations3@gmail.com with your order details</li>
                  <li>Include your name, order number, and reason for refund</li>
                  <li>We will respond within 2-3 business days</li>
                  <li>Approved refunds are processed within 7-10 business days</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">5. Non-Refundable Items</h2>
                <p className="mb-3">The following are non-refundable:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Consultation fees after the consultation has been conducted</li>
                  <li>Custom development work after client approval of deliverables</li>
                  <li>Third-party services or licenses purchased on your behalf</li>
                  <li>Course materials once accessed or downloaded</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">6. Refund Method</h2>
                <p>
                  Refunds will be processed using the same payment method used for the original purchase. 
                  If the original payment method is no longer available, we will work with you to arrange 
                  an alternative refund method (bank transfer, etc.).
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">7. Special Circumstances</h2>
                <p>
                  We understand that exceptional circumstances may arise. If you believe your situation 
                  warrants special consideration, please contact us directly. We will review each case 
                  individually and may make exceptions at our discretion.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">8. Dispute Resolution</h2>
                <p>
                  If you're not satisfied with our refund decision, you can request a review by emailing 
                  us with additional details. We aim to resolve all disputes amicably and fairly.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">9. Changes to Refund Policy</h2>
                <p>
                  We reserve the right to modify this refund policy at any time. Changes will be effective 
                  immediately upon posting on our website. Your continued use of our services after changes 
                  constitutes acceptance of the updated policy.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">10. Contact Us</h2>
                <p className="mb-3">
                  For refund requests or questions about this policy:
                </p>
                <ul className="list-none space-y-2">
                  <li>Email: snrautomations3@gmail.com</li>
                  <li>Phone: +91 8946084672</li>
                  <li>WhatsApp: +91 8946084672</li>
                  <li>Address: Golden Plaza, Karur-639005, Tamil Nadu, India</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RefundPolicyPage;
