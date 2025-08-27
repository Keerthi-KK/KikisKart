import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Product, Review } from "@shared/schema";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product-card";
import { useState, useEffect } from "react";

export default function Home() {
  const { data: bestsellerProducts = [] } = useQuery<Product[]>({
    queryKey: ["/api/products/bestsellers"],
  });

  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const featuredCollections = [
    {
      name: "Silk Sarees",
      description: "Lustrous weaves for unforgettable moments",
      image:
        "/assets/silksarees/KKSS25H001.jpeg?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      href: "/sarees?subcategory=silk",
    },
    {
      name: "Cotton Sarees",
      description: "Breezy comfort, everyday elegance",
      image:
        "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      href: "/sarees?subcategory=cotton",
    },
    {
      name: "Accessories",
      description: "Finish the look with statement accents",
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      href: "/accessories",
    },
  ];

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span
          key={i}
          className={i < rating ? "text-yellow-400" : "text-gray-300"}
        >
          ★
        </span>
      );
    }
    return stars;
  };
  const heroImages = [
    "/assets/banner1.jpg",
    "/assets/banner2.jpg",
    "/assets/banner3.jpg",
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 3000); // 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section
        className="relative h-[500px] lg:h-[650px] overflow-hidden"
        data-testid="hero-section"
      >
        <div
          className="absolute inset-0 flex transition-transform duration-1000"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {heroImages.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Slide ${idx + 1}`}
              className="w-full flex-shrink-0 object-cover"
            />
          ))}
        </div>
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Content on top */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center text-white px-4">
          <h1
            className="font-tan-pearl text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
            data-testid="hero-title"
          >
            Kiki's Kart
          </h1>
          <p
            className="text-xl sm:text-2xl lg:text-3xl font-light mb-4"
            data-testid="hero-tagline"
          >
            Where Tradition Meets Trend
          </p>
          <p
            className="text-lg opacity-90 mb-8 max-w-2xl"
            data-testid="hero-description"
          >
            Timeless sarees and elegant accessories—crafted to celebrate you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sarees">
              <Button 
               variant="outline"
               className="brand-gradient text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 hover:bg-teal-600 hover:text-white">
                Shop Sarees
              </Button>
            </Link>
            <Link href="/accessories">
              <Button
                variant="outline"
                className="brand-gradient text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 hover:bg-teal-600 hover:text-white"
              >
                Explore Accessories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="featured-collections-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              data-testid="featured-collections-title"
            >
              Featured Collections
            </h2>
            <p
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              data-testid="featured-collections-description"
            >
              Discover our handpicked selections that blend traditional
              craftsmanship with contemporary style
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {featuredCollections.map((collection) => (
              <Link key={collection.name} href={collection.href}>
                <div
                  className="group cursor-pointer"
                  data-testid={`featured-collection-${collection.name
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <h3
                        className="font-serif text-2xl font-bold mb-2"
                        data-testid={`collection-name-${collection.name
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {collection.name}
                      </h3>
                      <p
                        className="text-sm opacity-90 mb-4"
                        data-testid={`collection-description-${collection.name
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {collection.description}
                      </p>
                      <Button
                        className="bg-white text-gray-900 px-6 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors duration-200"
                        data-testid={`collection-shop-now-${collection.name
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        Shop Now
                      </Button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Festival Banner */}
      <section
        className="py-16 lg:py-24 bg-gradient-to-r from-purple-50 to-blue-50"
        data-testid="festival-banner-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800"
              alt="Vibrant festival celebration"
              className="w-full h-96 lg:h-[500px] object-cover"
            />
            <div className="absolute inset-0 brand-gradient opacity-80"></div>

            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
              <div className="max-w-3xl">
                <h2
                  className="font-serif text-3xl lg:text-5xl font-bold mb-6"
                  data-testid="festival-banner-title"
                >
                  Festival Collections
                </h2>
                <p
                  className="text-lg lg:text-xl opacity-90 mb-8"
                  data-testid="festival-banner-description"
                >
                  Celebrate the season with vibrant edits curated for every
                  occasion. From weddings to festive evenings—find your perfect
                  drape.
                </p>
                <Link href="/sarees?subcategory=festive">
                  <Button
                    className="bg-white text-brand-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg"
                    data-testid="festival-banner-shop-button"
                  >
                    Shop the Collection
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section
        className="py-16 lg:py-24 bg-white"
        data-testid="bestsellers-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              data-testid="bestsellers-title"
            >
              Best Sellers
            </h2>
            <p
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              data-testid="bestsellers-description"
            >
              Our most loved pieces, chosen by customers who appreciate quality
              and style
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestsellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products">
              <Button
                className="brand-gradient text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 hover:bg-teal-600 hover:text-white"
                data-testid="view-all-products-button"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section
        className="py-16 lg:py-24 bg-gray-50"
        data-testid="reviews-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              data-testid="reviews-title"
            >
              What Our Customers Say
            </h2>
            <p
              className="text-lg text-gray-600"
              data-testid="reviews-description"
            >
              Stories from our Kiki's Kart family
            </p>
          </div>

          <div className="flex space-x-6 overflow-x-auto review-scroll pb-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex-none w-80 bg-white rounded-2xl p-8 shadow-lg"
                data-testid={`review-${review.id}`}
              >
                <div className="flex items-center mb-4">
                  <div
                    className="flex text-yellow-400"
                    data-testid={`review-stars-${review.id}`}
                  >
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p
                  className="text-gray-700 mb-6"
                  data-testid={`review-comment-${review.id}`}
                >
                  "{review.comment}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 brand-gradient rounded-full flex items-center justify-center text-white font-semibold">
                    {review.customerName.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p
                      className="font-semibold text-gray-900"
                      data-testid={`review-customer-name-${review.id}`}
                    >
                      {review.customerName}
                    </p>
                    <p
                      className="text-sm text-gray-500"
                      data-testid={`review-customer-location-${review.id}`}
                    >
                      {review.customerLocation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 lg:py-24 bg-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
                data-testid="about-title"
              >
                Our Story
              </h2>
              <p
                className="text-lg text-gray-700 mb-6"
                data-testid="about-paragraph-1"
              >
                At Kiki's Kart, we believe that tradition and trend can
                beautifully coexist. Our carefully curated collection celebrates
                the timeless elegance of Indian fashion while embracing
                contemporary style sensibilities.
              </p>
              <p
                className="text-lg text-gray-700 mb-6"
                data-testid="about-paragraph-2"
              >
                From luxurious silk sarees that tell stories of heritage
                craftsmanship to comfortable cotton drapes perfect for modern
                life, every piece in our collection is chosen with love and
                attention to detail.
              </p>
              <p
                className="text-lg text-gray-700 mb-8"
                data-testid="about-paragraph-3"
              >
                We're not just selling clothes; we're preserving culture,
                supporting artisans, and helping you celebrate your unique style
                story.
              </p>
              <Link href="/about">
                <Button
                  className="brand-gradient text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity duration-200"
                  data-testid="about-read-more-button"
                >
                  Read More About Us
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"
                alt="Traditional textile artisan"
                className="rounded-2xl shadow-2xl"
                data-testid="about-image"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 brand-gradient rounded-2xl flex items-center justify-center">
                <span className="text-white text-3xl">❤️</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
