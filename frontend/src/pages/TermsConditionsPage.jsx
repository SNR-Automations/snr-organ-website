import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const TermsConditionsPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 space-y-4">
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 text-primary">
              Terms & Conditions
            </Badge>
            <h1 className="font-heading text-5xl font-bold">Terms & Conditions</h1>
            <p className="text-lg text-muted-foreground">
              Last updated: January 31, 2025
            </p>
          </div>

          <Card className="p-8 bg-card border-border">
            <div className="space-y-6 text-muted-foreground">
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using SNR Automations' website and services, you accept and agree to be 
                  bound by the terms and conditions outlined in this agreement. If you do not agree to these 
                  terms, please do not use our services.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">2. Services Description</h2>
                <p className="mb-3">SNR Automations provides:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>AI automation workflow development and implementation</li>
                  <li>All-in-one customized SaaS solutions for businesses</li>
                  <li>SNR Academy - AI and automation training courses</li>
                  <li>Business consultation and technical support services</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">3. User Responsibilities</h2>
                <p className="mb-3">As a user of our services, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Use our services only for lawful purposes</li>
                  <li>Not attempt to interfere with or disrupt our services</li>
                  <li>Respect intellectual property rights</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">4. Payment Terms</h2>
                <p className="mb-3">For paid services:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Payment is required before service delivery or course access</li>
                  <li>All fees are in Indian Rupees (INR) unless otherwise stated</li>
                  <li>Prices are subject to change with prior notice</li>
                  <li>Payments are processed securely through authorized payment gateways</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">5. SNR Academy Terms</h2>
                <p className="mb-3">For academy enrollments:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Course fee is ₹499 for the 5-hour live training session</li>
                  <li>Classes are conducted every Sunday from 10:00 AM to 3:00 PM IST</li>
                  <li>Students must attend live sessions or access recordings (if available)</li>
                  <li>Certificates are issued upon course completion</li>
                  <li>Access to WhatsApp VIP community is included with enrollment</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">6. Intellectual Property</h2>
                <p>
                  All content, materials, and intellectual property on this website and in our services 
                  are owned by SNR Automations. You may not reproduce, distribute, or create derivative 
                  works without explicit written permission.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">7. Service Modifications</h2>
                <p>
                  We reserve the right to modify, suspend, or discontinue any part of our services at any 
                  time with or without notice. We will not be liable to you or any third party for any 
                  modification, suspension, or discontinuation of services.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">8. Limitation of Liability</h2>
                <p>
                  SNR Automations shall not be liable for any indirect, incidental, special, consequential, 
                  or punitive damages resulting from your use of or inability to use our services. Our total 
                  liability shall not exceed the amount paid by you for the specific service in question.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">9. Indemnification</h2>
                <p>
                  You agree to indemnify and hold harmless SNR Automations, its officers, directors, employees, 
                  and agents from any claims, losses, damages, liabilities, and expenses arising out of your 
                  use of our services or violation of these terms.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">10. Governing Law</h2>
                <p>
                  These terms shall be governed by and construed in accordance with the laws of India. 
                  Any disputes arising from these terms shall be subject to the exclusive jurisdiction 
                  of the courts in Karur, Tamil Nadu, India.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">11. Contact Information</h2>
                <p className="mb-3">
                  For questions about these Terms & Conditions, contact us:
                </p>
                <ul className="list-none space-y-2">
                  <li>Email: snrautomations3@gmail.com</li>
                  <li>Phone: +91 8946084672</li>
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

export default TermsConditionsPage;
