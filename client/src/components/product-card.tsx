import { useState } from "react";
import { Heart, Star, Eye, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequestJson } from "@/lib/queryClient";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check if product is in wishlist
  const { data: wishlistStatus } = useQuery<{ isInWishlist: boolean }>({
    queryKey: ["/api/wishlist/check", product.id],
  });

  const isInWishlist = wishlistStatus?.isInWishlist || false;

  // Add to cart mutation
  const addToCartMutation = useMutation({
    mutationFn: () => apiRequestJson("POST", "/api/cart", { productId: product.id, quantity: 1 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart!",
        description: `${product.name} has been added to your cart.`,
      });
    },
    onError: () => {
      toast({
        title: "Failed to add to cart",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  // Add/remove from wishlist mutation
  const wishlistMutation = useMutation({
    mutationFn: async () => {
      if (isInWishlist) {
        // Find wishlist item and remove it
        const wishlistItems = await queryClient.fetchQuery({
          queryKey: ["/api/wishlist"],
        }) as any[];
        const item = wishlistItems.find((item: any) => item.productId === product.id);
        if (item) {
          return apiRequestJson("DELETE", `/api/wishlist/${item.id}`);
        }
      } else {
        return apiRequestJson("POST", "/api/wishlist", { productId: product.id });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist/check", product.id] });
      toast({
        title: isInWishlist ? "Removed from wishlist" : "Added to wishlist!",
        description: isInWishlist 
          ? `${product.name} has been removed from your wishlist.`
          : `${product.name} has been added to your wishlist.`,
      });
    },
    onError: () => {
      toast({
        title: "Failed to update wishlist",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  const discountPercentage = product.originalPrice 
    ? Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)
    : 0;

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star key={i} className="h-4 w-4 fill-yellow-400/50 text-yellow-400" />
        );
      } else {
        stars.push(
          <Star key={i} className="h-4 w-4 text-gray-300" />
        );
      }
    }
    return stars;
  };

  return (
    <div 
      className="product-card group cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`product-card-${product.id}`}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-image w-full h-80 object-cover"
          data-testid={`product-image-${product.id}`}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isBestseller && (
            <Badge className="bg-red-500 text-white" data-testid={`badge-bestseller-${product.id}`}>
              Bestseller
            </Badge>
          )}
          {product.isNew && (
            <Badge className="bg-green-500 text-white" data-testid={`badge-new-${product.id}`}>
              New
            </Badge>
          )}
          {product.subcategory === "handloom" && (
            <Badge className="bg-orange-500 text-white" data-testid={`badge-handloom-${product.id}`}>
              Handloom
            </Badge>
          )}
        </div>
        
        {/* Wishlist Button */}
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.preventDefault();
              wishlistMutation.mutate();
            }}
            disabled={wishlistMutation.isPending}
            className={`bg-white shadow-md transition-colors duration-200 ${
              isInWishlist 
                ? "text-red-500 hover:text-red-600" 
                : "text-gray-600 hover:text-red-500"
            }`}
            data-testid={`wishlist-button-${product.id}`}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>
        
        {/* Quick Actions on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-100 transition-all duration-300">
            <div className="space-x-2">
              <Button
                variant="secondary"
                size="sm"
                className="bg-white text-gray-900 hover:bg-gray-100"
                data-testid={`quick-view-button-${product.id}`}
              >
                <Eye className="h-4 w-4 mr-1" />
                Quick View
              </Button>
              <Button
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  addToCartMutation.mutate();
                }}
                disabled={addToCartMutation.isPending}
                className="brand-gradient text-white hover:opacity-90"
                data-testid={`add-to-cart-button-${product.id}`}
              >
                <ShoppingCart className="h-4 w-4 mr-1" />
                Add to Cart
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="font-semibold text-lg text-gray-900 mb-2" data-testid={`product-name-${product.id}`}>
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex" data-testid={`product-rating-${product.id}`}>
            {renderStars(parseFloat(product.rating || "0"))}
          </div>
          <span className="text-gray-500 text-sm ml-2" data-testid={`product-reviews-${product.id}`}>
            ({product.reviewCount} reviews)
          </span>
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900" data-testid={`product-price-${product.id}`}>
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through" data-testid={`product-original-price-${product.id}`}>
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          {discountPercentage > 0 && (
            <span className="text-green-600 text-sm font-medium" data-testid={`product-discount-${product.id}`}>
              {discountPercentage}% off
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
