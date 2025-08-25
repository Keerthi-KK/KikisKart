import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="brand-gradient text-white py-16 lg:py-24" data-testid="about-hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold mb-6" data-testid="about-hero-title">
            Our Story
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-3xl mx-auto" data-testid="about-hero-subtitle">
            Where Tradition Meets Trend - A journey of preserving heritage while embracing modernity
          </p>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-16 lg:py-24 bg-white" data-testid="about-story-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="about-story-title">
                Celebrating Heritage, Embracing Style
              </h2>
              <p className="text-lg text-gray-700 mb-6" data-testid="about-story-paragraph-1">
                At Kiki's Kart, we believe that tradition and trend can beautifully coexist. Our carefully curated collection celebrates the timeless elegance of Indian fashion while embracing contemporary style sensibilities.
              </p>
              <p className="text-lg text-gray-700 mb-6" data-testid="about-story-paragraph-2">
                From luxurious silk sarees that tell stories of heritage craftsmanship to comfortable cotton drapes perfect for modern life, every piece in our collection is chosen with love and attention to detail.
              </p>
              <p className="text-lg text-gray-700 mb-8" data-testid="about-story-paragraph-3">
                We're not just selling clothes; we're preserving culture, supporting artisans, and helping you celebrate your unique style story.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                alt="Traditional textile artisan at work" 
                className="rounded-2xl shadow-2xl w-full" 
                data-testid="about-story-image"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 brand-gradient rounded-2xl flex items-center justify-center">
                <span className="text-white text-3xl">❤️</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 lg:py-24 bg-gray-50" data-testid="about-mission-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="about-mission-title">
              Our Mission & Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-testid="about-mission-description">
              Guided by our commitment to quality, authenticity, and customer satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="value-quality">
              <div className="w-16 h-16 brand-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">✨</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Quality Craftsmanship</h3>
              <p className="text-gray-600">
                Every piece is carefully selected for its superior quality, ensuring you receive only the finest traditional wear that stands the test of time.
              </p>
            </div>

            <div className="text-center" data-testid="value-authenticity">
              <div className="w-16 h-16 brand-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🎨</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Authentic Heritage</h3>
              <p className="text-gray-600">
                We work directly with skilled artisans and traditional weavers, preserving ancient techniques while supporting local communities.
              </p>
            </div>

            <div className="text-center" data-testid="value-style">
              <div className="w-16 h-16 brand-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">💫</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-4">Modern Style</h3>
              <p className="text-gray-600">
                Our curated collection bridges the gap between traditional elegance and contemporary fashion, perfect for today's confident woman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Story */}
      <section className="py-16 lg:py-24 bg-white" data-testid="about-team-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                alt="Our founder and team" 
                className="rounded-2xl shadow-2xl w-full" 
                data-testid="about-team-image"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="about-team-title">
                Founded with Passion
              </h2>
              <p className="text-lg text-gray-700 mb-6" data-testid="about-team-paragraph-1">
                Kiki's Kart was born from a deep appreciation for Indian textile heritage and a vision to make traditional fashion accessible to modern women everywhere.
              </p>
              <p className="text-lg text-gray-700 mb-6" data-testid="about-team-paragraph-2">
                Our founder, inspired by her grandmother's vintage saree collection, recognized the need for a platform that celebrates both the artistry of traditional weaving and the evolving fashion preferences of today's generation.
              </p>
              <p className="text-lg text-gray-700 mb-8" data-testid="about-team-paragraph-3">
                Today, our dedicated team works tirelessly to source the finest pieces, ensuring each customer finds something that speaks to their personal style while honoring our rich cultural heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 brand-gradient text-white" data-testid="about-cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6" data-testid="about-cta-title">
            Join Our Journey
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto" data-testid="about-cta-description">
            Become part of the Kiki's Kart family and discover the perfect blend of tradition and trend in every piece you wear.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button 
                className="bg-white text-brand-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg"
                data-testid="about-cta-shop-button"
              >
                Explore Our Collection
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-brand-primary transition-all duration-200"
                data-testid="about-cta-contact-button"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
