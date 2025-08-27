import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Sarees from "@/pages/sarees";
import Accessories from "@/pages/accessories";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import AllProducts from "@/pages/all-products";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CartSidebar from "@/components/cart-sidebar";
import WishlistSidebar from "@/components/wishlist-sidebar";
import { useStore } from "@/lib/store";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/sarees" component={Sarees} />
      <Route path="/accessories" component={Accessories} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/products" component={AllProducts} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { isCartOpen, isWishlistOpen } = useStore();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-gray-50">
          {/* Announcement Bar */}
          <div className="brand-gradient text-white text-center py-2 text-sm overflow-hidden relative">
            <div 
              className="whitespace-nowrap inline-block animate-marquee"
              style={{ paddingLeft: '100%' }}
            >
              <p style={{ margin: 0, display: 'inline-block' }}>
                ✨ Free shipping on orders over ₹999 | Use code: TRADITION15 for 15% off
              </p>
            </div>
            
            {/* CSS animation for marquee effect */}
            <style>{`
              @keyframes marquee {
                0% {
                  transform: translateX(0);
                }
                100% {
                  transform: translateX(-100%);
                }
              }
              .animate-marquee {
                animation: marquee 15s linear infinite;
              }
            `}</style>
          </div>
          
          <Header />
          <main>
            <Router />
          </main>
          <Footer />
          
          {/* Sidebars */}
          {isCartOpen && <CartSidebar />}
          {isWishlistOpen && <WishlistSidebar />}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
