import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Clock, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="brand-gradient text-white py-16 lg:py-24" data-testid="contact-hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-6" data-testid="contact-hero-title">
            Get in Touch
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto" data-testid="contact-hero-subtitle">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-24" data-testid="contact-content-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8" data-testid="contact-info-title">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <Card data-testid="contact-info-email">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 brand-gradient rounded-full flex items-center justify-center">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Email Us</h3>
                        <p className="text-gray-600">hello@kikiskart.com</p>
                        <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="contact-info-phone">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 brand-gradient rounded-full flex items-center justify-center">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Call Us</h3>
                        <p className="text-gray-600">+91 98765 43210</p>
                        <p className="text-sm text-gray-500">Mon-Sat: 10 AM - 7 PM IST</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="contact-info-hours">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 brand-gradient rounded-full flex items-center justify-center">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Business Hours</h3>
                        <p className="text-gray-600">Monday - Saturday</p>
                        <p className="text-sm text-gray-500">10:00 AM - 7:00 PM IST</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card data-testid="contact-info-address">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 brand-gradient rounded-full flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Visit Our Showroom</h3>
                        <p className="text-gray-600">123 Fashion Street, Mumbai</p>
                        <p className="text-sm text-gray-500">Maharashtra, India - 400001</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card data-testid="contact-form-card">
                <CardContent className="p-8">
                  <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8" data-testid="contact-form-title">
                    Send us a Message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          data-testid="contact-form-name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your.email@example.com"
                          data-testid="contact-form-email"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="What is this regarding?"
                        data-testid="contact-form-subject"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us how we can help you..."
                        data-testid="contact-form-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full brand-gradient text-white hover:opacity-90 py-3"
                      data-testid="contact-form-submit"
                    >
                      {isSubmitting ? (
                        <>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-white" data-testid="contact-faq-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="contact-faq-title">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600" data-testid="contact-faq-description">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            <Card data-testid="faq-shipping">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">What are your shipping policies?</h3>
                <p className="text-gray-600">
                  We offer free shipping on orders over ₹999. Standard delivery takes 3-5 business days, 
                  and express delivery is available for urgent orders.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-returns">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">What is your return policy?</h3>
                <p className="text-gray-600">
                  We accept returns within 30 days of purchase. Items must be in original condition 
                  with tags attached. Free return pickup is available.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-sizing">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">How do I choose the right size?</h3>
                <p className="text-gray-600">
                  Each product page includes detailed size charts. Our customer service team is also 
                  available to help with sizing questions via phone or email.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="faq-care">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">How should I care for my sarees?</h3>
                <p className="text-gray-600">
                  Care instructions vary by fabric type. We provide detailed care guides with each purchase. 
                  Generally, dry cleaning is recommended for silk sarees, while cotton sarees can be hand washed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
