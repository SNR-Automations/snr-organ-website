import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Scale, Shield, FileText } from 'lucide-react';

const LegalPage = () => {
  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 space-y-4">
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 text-primary">
              Legal Information
            </Badge>
            <h1 className="font-heading text-5xl font-bold">Legal</h1>
            <p className="text-lg text-muted-foreground">
              Important legal information about SNR Automations
            </p>
          </div>

          <div className="space-y-8">
            <Card className="p-8 bg-card border-border">
              <div className="flex items-start space-x-4">
                <Scale className="w-8 h-8 text-primary mt-1" />
                <div>
                  <h2 className="font-heading text-2xl font-bold mb-4">Company Information</h2>
                  <div className="space-y-3 text-muted-foreground">
                    <p><strong>Legal Name:</strong> SNR Automations</p>
                    <p><strong>Founder & CEO:</strong> S.N. Rathnadevi</p>
                    <p><strong>Business Type:</strong> AI Automation & SaaS Solutions Provider</p>
                    <p><strong>Registration:</strong> India</p>
                    <p><strong>Address:</strong> Golden Plaza, S.F.No.292 & 506, second floor, Near Arun Agency, Collectorate Road, Thanthonimalai, Karur-639005, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="flex items-start space-x-4">
                <Shield className="w-8 h-8 text-primary mt-1" />
                <div>
                  <h2 className="font-heading text-2xl font-bold mb-4">Services Offered</h2>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• AI-powered automation workflows</li>
                    <li>• All-in-one customized SaaS solutions</li>
                    <li>• AI & Automation training through SNR Academy</li>
                    <li>• Business consultation and implementation services</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="flex items-start space-x-4">
                <FileText className="w-8 h-8 text-primary mt-1" />
                <div>
                  <h2 className="font-heading text-2xl font-bold mb-4">Contact Information</h2>
                  <div className="space-y-2 text-muted-foreground">
                    <p><strong>Email:</strong> snrautomations3@gmail.com</p>
                    <p><strong>Phone:</strong> +91 8946084672</p>
                    <p><strong>Business Hours:</strong> Monday to Friday, 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card border-border">
              <h2 className="font-heading text-2xl font-bold mb-4">Disclaimer</h2>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  The information provided on this website is for general informational purposes only. 
                  While we strive to keep the information up to date and correct, we make no representations 
                  or warranties of any kind, express or implied, about the completeness, accuracy, reliability, 
                  suitability or availability with respect to the website or the information, products, services, 
                  or related graphics contained on the website for any purpose.
                </p>
                <p>
                  Any reliance you place on such information is therefore strictly at your own risk. 
                  In no event will we be liable for any loss or damage including without limitation, 
                  indirect or consequential loss or damage, or any loss or damage whatsoever arising 
                  from loss of data or profits arising out of, or in connection with, the use of this website.
                </p>
                <p>
                  Through this website you are able to link to other websites which are not under the 
                  control of SNR Automations. We have no control over the nature, content and availability 
                  of those sites. The inclusion of any links does not necessarily imply a recommendation 
                  or endorse the views expressed within them.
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

export default LegalPage;
