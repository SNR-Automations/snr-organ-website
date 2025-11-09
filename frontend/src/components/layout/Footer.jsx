import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleLocationClick = () => {
    window.open('https://www.google.com/maps/search/?api=1&query=Golden+Plaza+S.F.No.292+506+second+floor+Near+Arun+Agency+Collectorate+Road+Thanthonimalai+Karur+639005+Tamil+Nadu+India', '_blank');
  };

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="relative flex items-center justify-center w-24 h-24">
              {/* Outer shining circle */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-primary-glow to-primary opacity-20 blur-2xl"></div>
              
              {/* Logo container - FILLED COMPLETELY */}
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-muted/20 to-background border-2 border-primary flex items-center justify-center overflow-hidden z-10 p-1">
                <img
                  src="https://customer-assets.emergentagent.com/job_9f10ed26-d832-4e0e-83ab-d47fdb9dd326/artifacts/sqgye10g_snr%20logo%20png.jpg"
                  alt="SNR Automations"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              We build AI automation workflows and AI automation SaaS products for businesses worldwide.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/services/automate-tasks"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Automate Tasks
                </Link>
              </li>
              <li>
                <Link
                  to="/build-yours"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  All-in-one Customized SaaS
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/legal" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Legal
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-muted-foreground">
                <Mail size={16} className="mt-0.5 text-primary" />
                <a
                  href="mailto:snrautomations3@gmail.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  snrautomations3@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground">
                <Phone size={16} className="mt-0.5 text-primary" />
                <a href="tel:+918946084672" className="hover:text-primary transition-colors">
                  +91 8946084672
                </a>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground">
                <MapPin size={16} className="mt-0.5 text-primary" />
                <button
                  onClick={handleLocationClick}
                  className="hover:text-primary transition-colors text-left"
                >
                  Golden Plaza, S.F.No.292 & 506, second floor,<br />
                  Near Arun Agency, Collectorate Road,<br />
                  Thanthonimalai, Karur-639005,<br />
                  Tamil Nadu, India
                </button>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} SNR AUTOMATIONS. All Rights Reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with <span className="text-primary">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
