import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductCard from "@/components/product-card";

export default function Sarees() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(window.location.search);
  const subcategory = urlParams.get('subcategory') || '';
  
  const [sortBy, setSortBy] = useState("popularity");
  const [selectedSubcategory, setSelectedSubcategory] = useState(subcategory || "all");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", "category", "sarees", "subcategory", selectedSubcategory === "all" ? "" : selectedSubcategory],
    queryFn: async () => {
      const params = new URLSearchParams({ category: "sarees" });
      if (selectedSubcategory && selectedSubcategory !== "all") {
        params.set("subcategory", selectedSubcategory);
      }
      const response = await fetch(`/api/products?${params}`);
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    },
  });

  const subcategories = [
    { value: "all", label: "All Sarees" },
    { value: "silk", label: "Silk Sarees" },
    { value: "cotton", label: "Cotton Sarees" },
    { value: "handloom", label: "Handloom Sarees" },
    { value: "festive", label: "Festive Sarees" },
  ];

  const sortOptions = [
    { value: "popularity", label: "Popularity" },
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
  ];

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "price-low":
        return parseFloat(a.price) - parseFloat(b.price);
      case "price-high":
        return parseFloat(b.price) - parseFloat(a.price);
      case "popularity":
      default:
        return b.reviewCount - a.reviewCount;
    }
  });

  const currentSubcategoryName = subcategories.find(sub => sub.value === selectedSubcategory)?.label || "All Sarees";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="sarees-page-title">
            {currentSubcategoryName}
          </h1>
          <p className="text-lg text-gray-600" data-testid="sarees-page-description">
            Discover our beautiful collection of traditional and contemporary sarees
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <Select value={selectedSubcategory} onValueChange={setSelectedSubcategory}>
              <SelectTrigger className="w-full sm:w-64" data-testid="subcategory-filter">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {subcategories.map((sub) => (
                  <SelectItem key={sub.value} value={sub.value} data-testid={`subcategory-option-${sub.value}`}>
                    {sub.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48" data-testid="sort-filter">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value} data-testid={`sort-option-${option.value}`}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-12" data-testid="sarees-loading">
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="text-center py-12" data-testid="sarees-empty">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600" data-testid="products-count">
                Showing {sortedProducts.length} products
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-testid="products-grid">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
