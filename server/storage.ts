import { type User, type InsertUser, type Product, type InsertProduct, type CartItem, type InsertCartItem, type WishlistItem, type InsertWishlistItem, type Review, type InsertReview, type NewsletterSubscriber, type InsertNewsletterSubscriber } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Product methods
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProductsBySubcategory(subcategory: string): Promise<Product[]>;
  getBestsellerProducts(): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Cart methods
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;
  
  // Wishlist methods
  getWishlistItems(sessionId: string): Promise<(WishlistItem & { product: Product })[]>;
  addToWishlist(wishlistItem: InsertWishlistItem): Promise<WishlistItem>;
  removeFromWishlist(id: string): Promise<boolean>;
  isInWishlist(productId: string, sessionId: string): Promise<boolean>;
  
  // Review methods
  getReviews(): Promise<Review[]>;
  getProductReviews(productId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Newsletter methods
  subscribeNewsletter(subscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber>;
  isEmailSubscribed(email: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private wishlistItems: Map<string, WishlistItem>;
  private reviews: Map<string, Review>;
  private newsletter: Map<string, NewsletterSubscriber>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.wishlistItems = new Map();
    this.reviews = new Map();
    this.newsletter = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample products
    const sampleProducts: (InsertProduct & { id: string })[] = [
      {
        id: "KKSS25H001",
        name: "Royal Blue Silk Saree",
        description: "Luxurious silk saree with gold border, perfect for special occasions",
        price: "3999",
        originalPrice: "5999",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H001.jpeg"],
        rating: "4.8",
        reviewCount: 124,
        isAvailable: true,
        isBestseller: true,
        isNew: false,
        tags: ["silk", "traditional", "wedding"],
      },
      {
        id: "KKSS25H002",
        name: "Elegant Maroon Silk Saree",
        description: "Rich maroon silk saree with intricate zari work, ideal for weddings",
        price: "4299",
        originalPrice: "6499",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H002.jpeg"],
        rating: "4.9",
        reviewCount: 156,
        isAvailable: true,
        isBestseller: true,
        isNew: false,
        tags: ["silk", "zari", "wedding", "maroon"],
      },
      {
        id: "KKSS25H003",
        name: "Peach Silk Saree with Border",
        description: "Soft peach colored silk saree with contrasting border design",
        price: "3699",
        originalPrice: "5499",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H003.jpeg"],
        rating: "4.7",
        reviewCount: 98,
        isAvailable: true,
        isBestseller: false,
        isNew: true,
        tags: ["silk", "peach", "border", "elegant"],
      },
      {
        id: "KKSS25H004",
        name: "Green Silk Saree with Floral Motifs",
        description: "Vibrant green silk saree featuring beautiful floral patterns",
        price: "4199",
        originalPrice: "6299",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H004.jpeg"],
        rating: "4.6",
        reviewCount: 87,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["silk", "green", "floral", "traditional"],
      },
      {
        id: "KKSS25H005",
        name: "Cream Silk Saree with Gold Work",
        description: "Cream colored silk saree with exquisite gold embroidery",
        price: "4599",
        originalPrice: "6899",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H005.jpeg"],
        rating: "4.8",
        reviewCount: 112,
        isAvailable: true,
        isBestseller: true,
        isNew: false,
        tags: ["silk", "cream", "gold", "embroidery"],
      },
      {
        id: "KKSS25H006",
        name: "Pink Silk Saree with Traditional Patterns",
        description: "Beautiful pink silk saree with traditional Indian patterns",
        price: "3899",
        originalPrice: "5799",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H006.jpeg"],
        rating: "4.5",
        reviewCount: 76,
        isAvailable: true,
        isBestseller: false,
        isNew: true,
        tags: ["silk", "pink", "traditional", "patterns"],
      },
      {
        id: "KKSS25H007",
        name: "Orange Silk Saree with Heavy Border",
        description: "Bright orange silk saree with heavy gold border work",
        price: "4799",
        originalPrice: "7199",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H007.jpeg"],
        rating: "4.9",
        reviewCount: 134,
        isAvailable: true,
        isBestseller: true,
        isNew: false,
        tags: ["silk", "orange", "gold-border", "festive"],
      },
      {
        id: "KKSS25H008",
        name: "Purple Silk Saree with Stone Work",
        description: "Royal purple silk saree adorned with stone embellishments",
        price: "4999",
        originalPrice: "7499",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H008.jpeg"],
        rating: "4.7",
        reviewCount: 103,
        isAvailable: true,
        isBestseller: false,
        isNew: true,
        tags: ["silk", "purple", "stone-work", "luxury"],
      },
      {
        id: "KKSS25H009",
        name: "Red Silk Saree with Temple Border",
        description: "Classic red silk saree featuring traditional temple border design",
        price: "4399",
        originalPrice: "6599",
        category: "sarees",
        subcategory: "silk",
        images: ["/assets/silksarees/KKSS25H009.jpeg"],
        rating: "4.8",
        reviewCount: 121,
        isAvailable: true,
        isBestseller: true,
        isNew: false,
        tags: ["silk", "red", "temple-border", "classic"],
      },
      {
        id: "2",
        name: "Handwoven Cotton Saree",
        description: "Comfortable cotton saree perfect for daily wear",
        price: "1899",
        category: "sarees",
        subcategory: "cotton",
        images: ["https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.5",
        reviewCount: 89,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["cotton", "handwoven", "daily-wear"],
      },
      {
        id: "3",
        name: "Traditional Gold Jumkas",
        description: "Elegant gold-plated jumka earrings",
        price: "899",
        originalPrice: "1299",
        category: "accessories",
        subcategory: "jumkas",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.9",
        reviewCount: 56,
        isAvailable: true,
        isBestseller: false,
        isNew: true,
        tags: ["gold", "traditional", "earrings"],
      },
      {
        id: "4",
        name: "Designer Embroidered Saree",
        description: "Beautiful designer saree with intricate embroidery",
        price: "4599",
        category: "sarees",
        subcategory: "festive",
        images: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.6",
        reviewCount: 67,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["designer", "embroidered", "festive"],
      },
      {
        id: "5",
        name: "Hair Accessory Set",
        description: "Complete set of traditional hair accessories",
        price: "599",
        originalPrice: "899",
        category: "accessories",
        subcategory: "clips",
        images: ["https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.7",
        reviewCount: 34,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["hair", "accessories", "set"],
      },
      {
        id: "6",
        name: "Handloom Heritage Saree",
        description: "Traditional handloom saree preserving ancient weaving techniques",
        price: "2499",
        category: "sarees",
        subcategory: "handloom",
        images: ["https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.8",
        reviewCount: 92,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["handloom", "heritage", "traditional"],
      },
      {
        id: "7",
        name: "Daily Wear Cotton Saree",
        description: "Lightweight cotton saree perfect for everyday use",
        price: "1299",
        category: "sarees",
        subcategory: "cotton",
        images: ["https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.3",
        reviewCount: 67,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["cotton", "daily-wear", "comfortable"],
      },
      {
        id: "8",
        name: "Festival Special Saree",
        description: "Vibrant festive saree with mirror work and embroidery",
        price: "2899",
        originalPrice: "4299",
        category: "sarees",
        subcategory: "festive",
        images: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.4",
        reviewCount: 78,
        isAvailable: true,
        isBestseller: false,
        isNew: true,
        tags: ["festive", "mirror-work", "embroidery"],
      },
      {
        id: "9",
        name: "Traditional Handloom Cotton",
        description: "Authentic handloom cotton saree from traditional weavers",
        price: "2199",
        category: "sarees",
        subcategory: "handloom",
        images: ["https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.6",
        reviewCount: 83,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["handloom", "cotton", "traditional"],
      },
      {
        id: "10",
        name: "Silver Chain Necklace",
        description: "Elegant silver chain necklace with traditional pendant",
        price: "1299",
        originalPrice: "1999",
        category: "accessories",
        subcategory: "chains",
        images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.5",
        reviewCount: 45,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["silver", "necklace", "traditional"],
      },
      {
        id: "11",
        name: "Gold Plated Hair Clips",
        description: "Set of beautiful gold plated traditional hair clips",
        price: "499",
        originalPrice: "799",
        category: "accessories",
        subcategory: "clips",
        images: ["https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.2",
        reviewCount: 32,
        isAvailable: true,
        isBestseller: false,
        isNew: true,
        tags: ["gold", "hair-clips", "traditional"],
      },
      {
        id: "12",
        name: "Traditional Bangles Set",
        description: "Set of colorful traditional glass bangles",
        price: "699",
        originalPrice: "999",
        category: "accessories",
        subcategory: "bands",
        images: ["https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"],
        rating: "4.4",
        reviewCount: 38,
        isAvailable: true,
        isBestseller: false,
        isNew: false,
        tags: ["bangles", "glass", "traditional", "colorful"],
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, { 
        ...product, 
        originalPrice: product.originalPrice || null,
        rating: product.rating || "0",
        reviewCount: product.reviewCount || 0,
        isAvailable: product.isAvailable ?? true,
        isBestseller: product.isBestseller ?? false,
        isNew: product.isNew ?? false,
        tags: product.tags || [],
        createdAt: new Date() 
      });
    });

    // Sample reviews
    const sampleReviews: (InsertReview & { id: string })[] = [
      {
        id: "r1",
        productId: null,
        customerName: "Priya Sharma",
        customerLocation: "Mumbai",
        rating: 5,
        comment: "The silk saree I ordered exceeded my expectations! The quality is exceptional and the colors are exactly as shown. Perfect for my sister's wedding.",
      },
      {
        id: "r2",
        productId: null,
        customerName: "Anita Mehta",
        customerLocation: "Delhi",
        rating: 5,
        comment: "Love the cotton sarees collection! They're so comfortable for daily wear and the designs are beautiful. Fast delivery too!",
      },
      {
        id: "r3",
        productId: null,
        customerName: "Riya Gupta",
        customerLocation: "Bangalore",
        rating: 5,
        comment: "The jumkas are absolutely gorgeous! Perfect finishing and they match beautifully with traditional outfits. Highly recommend!",
      }
    ];

    sampleReviews.forEach(review => {
      this.reviews.set(review.id, { 
        ...review, 
        productId: review.productId || null,
        createdAt: new Date() 
      });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      product => product.category === category
    );
  }

  async getProductsBySubcategory(subcategory: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      product => product.subcategory === subcategory
    );
  }

  async getBestsellerProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      product => product.isBestseller
    );
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(
      product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.subcategory.toLowerCase().includes(lowerQuery) ||
        (product.tags || []).some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      originalPrice: insertProduct.originalPrice || null,
      rating: insertProduct.rating || "0",
      reviewCount: insertProduct.reviewCount || 0,
      isAvailable: insertProduct.isAvailable ?? true,
      isBestseller: insertProduct.isBestseller ?? false,
      isNew: insertProduct.isNew ?? false,
      tags: insertProduct.tags || [],
      createdAt: new Date() 
    };
    this.products.set(id, product);
    return product;
  }

  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const items = Array.from(this.cartItems.values()).filter(
      item => item.sessionId === sessionId
    );
    
    return items.map(item => {
      const product = this.products.get(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);
      return { ...item, product };
    });
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.productId === insertCartItem.productId && item.sessionId === insertCartItem.sessionId
    );

    if (existingItem) {
      existingItem.quantity += (insertCartItem.quantity || 1);
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    }

    const id = randomUUID();
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id, 
      quantity: insertCartItem.quantity || 1,
      createdAt: new Date() 
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;
    
    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const items = Array.from(this.cartItems.entries()).filter(
      ([_, item]) => item.sessionId === sessionId
    );
    
    items.forEach(([id]) => this.cartItems.delete(id));
    return true;
  }

  async getWishlistItems(sessionId: string): Promise<(WishlistItem & { product: Product })[]> {
    const items = Array.from(this.wishlistItems.values()).filter(
      item => item.sessionId === sessionId
    );
    
    return items.map(item => {
      const product = this.products.get(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);
      return { ...item, product };
    });
  }

  async addToWishlist(insertWishlistItem: InsertWishlistItem): Promise<WishlistItem> {
    const id = randomUUID();
    const wishlistItem: WishlistItem = { ...insertWishlistItem, id, createdAt: new Date() };
    this.wishlistItems.set(id, wishlistItem);
    return wishlistItem;
  }

  async removeFromWishlist(id: string): Promise<boolean> {
    return this.wishlistItems.delete(id);
  }

  async isInWishlist(productId: string, sessionId: string): Promise<boolean> {
    return Array.from(this.wishlistItems.values()).some(
      item => item.productId === productId && item.sessionId === sessionId
    );
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values());
  }

  async getProductReviews(productId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(
      review => review.productId === productId
    );
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { 
      ...insertReview, 
      id, 
      productId: insertReview.productId || null,
      createdAt: new Date() 
    };
    this.reviews.set(id, review);
    return review;
  }

  async subscribeNewsletter(insertSubscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber> {
    const existing = Array.from(this.newsletter.values()).find(
      sub => sub.email === insertSubscriber.email
    );
    
    if (existing) {
      return existing;
    }

    const id = randomUUID();
    const subscriber: NewsletterSubscriber = { ...insertSubscriber, id, subscribedAt: new Date() };
    this.newsletter.set(id, subscriber);
    return subscriber;
  }

  async isEmailSubscribed(email: string): Promise<boolean> {
    return Array.from(this.newsletter.values()).some(
      sub => sub.email === email
    );
  }
}

export const storage = new MemStorage();
