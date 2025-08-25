import { X, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequestJson } from "@/lib/queryClient";
import type { WishlistItem, Product } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function WishlistSidebar() {
  const { setWishlistOpen } = useStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: wishlistItems = [], isLoading } = useQuery<(WishlistItem & { product: Product })[]>({
    queryKey: ["/api/wishlist"],
  });

  const removeFromWishlistMutation = useMutation({
    mutationFn: (id: string) => apiRequestJson("DELETE", `/api/wishlist/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/wishlist"] });
      toast({
        title: "Removed from wishlist",
        description: "Item has been removed from your wishlist.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to remove item",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  const addToCartMutation = useMutation({
    mutationFn: (productId: string) => apiRequestJson("POST", "/api/cart", { productId, quantity: 1 }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Added to cart!",
        description: "Item has been added to your cart.",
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

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={() => setWishlistOpen(false)}
        data-testid="wishlist-overlay"
      />
      
      {/* Sidebar */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="font-semibold text-lg flex items-center" data-testid="wishlist-title">
            <Heart className="h-5 w-5 mr-2" />
            Wishlist ({wishlistItems.length})
          </h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setWishlistOpen(false)}
            data-testid="wishlist-close-button"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="text-center text-gray-500" data-testid="wishlist-loading">
              Loading...
            </div>
          ) : wishlistItems.length === 0 ? (
            <div className="text-center text-gray-500 py-8" data-testid="wishlist-empty">
              <Heart className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium mb-2">Your wishlist is empty</p>
              <p className="text-sm">Save items you love to your wishlist!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex gap-4 p-4 border rounded-lg"
                  data-testid={`wishlist-item-${item.id}`}
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                    data-testid={`wishlist-item-image-${item.id}`}
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm" data-testid={`wishlist-item-name-${item.id}`}>
                      {item.product.name}
                    </h4>
                    <p className="text-sm text-gray-500 mb-2" data-testid={`wishlist-item-price-${item.id}`}>
                      ₹{item.product.price}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => addToCartMutation.mutate(item.product.id)}
                        disabled={addToCartMutation.isPending}
                        className="brand-gradient text-white hover:opacity-90"
                        data-testid={`wishlist-item-add-to-cart-${item.id}`}
                      >
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        Add to Cart
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFromWishlistMutation.mutate(item.id)}
                        disabled={removeFromWishlistMutation.isPending}
                        className="text-red-500 hover:text-red-700"
                        data-testid={`wishlist-item-remove-${item.id}`}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
