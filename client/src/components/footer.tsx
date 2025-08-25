import { useState } from "react";
import { Link } from "wouter";
import { Instagram, Facebook, MessageCircle, Mail, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequestJson } from "@/lib/queryClient";
import logoImage from "@assets/Logo png_1756100384017.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: (email: string) => apiRequestJson("POST", "/api/newsletter", { email }),
    onSuccess: () => {
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for joining Kiki's Circle. You'll receive early access to new collections.",
      });
      setEmail("");
    },
    onError: () => {
      toast({
        title: "Subscription failed",
        description: "Please try again or contact us for assistance.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter Section */}
      <section className="brand-gradient text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6" data-testid="newsletter-title">
              Join Kiki's Circle
            </h2>
            <p className="text-lg opacity-90 mb-8" data-testid="newsletter-description">
              Be the first to know about new collections, exclusive offers, and styling tips. Join our community of fashion-forward women who appreciate timeless elegance.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 max-w-md px-6 py-4 rounded-xl text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
                required
                data-testid="newsletter-email-input"
              />
              <Button
                type="submit"
                disabled={newsletterMutation.isPending}
                className="bg-white text-brand-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200"
                data-testid="newsletter-subscribe-button"
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
            
            <p className="text-sm opacity-75" data-testid="newsletter-disclaimer">
              Join 10,000+ happy customers • Unsubscribe anytime
            </p>
          </div>
        </div>
      </section>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img 
                src={logoImage} 
                alt="Kiki's Kart Logo" 
                className="h-10 w-auto mb-4 filter brightness-0 invert"
                data-testid="footer-logo"
              />
              <p className="text-gray-400 mb-4" data-testid="footer-brand-description">
                Where Tradition Meets Trend. Discover timeless Indian fashion that celebrates your unique style.
              </p>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4" data-testid="footer-quicklinks-title">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <span className="hover:text-white transition-colors duration-200 cursor-pointer" data-testid="footer-link-home">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/sarees">
                  <span className="hover:text-white transition-colors duration-200 cursor-pointer" data-testid="footer-link-sarees">
                    Sarees
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/accessories">
                  <span className="hover:text-white transition-colors duration-200 cursor-pointer" data-testid="footer-link-accessories">
                    Accessories
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="hover:text-white transition-colors duration-200 cursor-pointer" data-testid="footer-link-about">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-white transition-colors duration-200 cursor-pointer" data-testid="footer-link-contact">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Customer Support */}
          <div>
            <h3 className="font-semibold text-white mb-4" data-testid="footer-support-title">Customer Support</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="footer-link-shipping">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="footer-link-returns">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="footer-link-size-guide">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="footer-link-faqs">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors duration-200" data-testid="footer-link-care">
                  Care Instructions
                </a>
              </li>
            </ul>
          </div>
          
          {/* Connect With Us */}
          <div>
            <h3 className="font-semibold text-white mb-4" data-testid="footer-connect-title">Connect With Us</h3>
            <div className="flex space-x-4 mb-6">
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-brand-primary transition-colors duration-200"
                data-testid="footer-social-instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-brand-primary transition-colors duration-200"
                data-testid="footer-social-facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-full hover:bg-green-500 transition-colors duration-200"
                data-testid="footer-social-whatsapp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
            <div className="text-sm space-y-2">
              <div className="flex items-center space-x-2" data-testid="footer-contact-email">
                <Mail className="h-4 w-4" />
                <span>hello@kikiskart.com</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="footer-contact-phone">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="footer-contact-hours">
                <Clock className="h-4 w-4" />
                <span>Mon-Sat: 10 AM - 7 PM</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400" data-testid="footer-copyright">
            © 2024 Kiki's Kart. All rights reserved. Made with ❤️ for traditional fashion lovers.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a 
              href="#" 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
              data-testid="footer-link-privacy"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
              data-testid="footer-link-terms"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
