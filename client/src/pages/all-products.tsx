import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import { useStore } from "@/lib/store";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import ProductCard from "@/components/product-card";

export default function AllProducts() {
  const { searchQuery, setSearchQuery } = useStore();
  const [sortBy, setSortBy] = useState("popularity");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [subcategoryFilter, setSubcategoryFilter] = useState("all");
  const [localSearchQuery, setLocalSearchQuery] = useState("");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter((product) => {
      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
      const matchesSubcategory = subcategoryFilter === "all" || product.subcategory === subcategoryFilter;
      const matchesSearch = !localSearchQuery || 
        product.name.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
        (product.tags || []).some((tag: string) => tag.toLowerCase().includes(localSearchQuery.toLowerCase()));
      const matchesGlobalSearch = !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.tags || []).some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSubcategory && matchesSearch && matchesGlobalSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "price-low":
          return parseFloat(a.price) - parseFloat(b.price);
        case "price-high":
          return parseFloat(b.price) - parseFloat(a.price);
        case "name":
          return a.name.localeCompare(b.name);
        case "popularity":
        default:
          return b.reviewCount - a.reviewCount;
      }
    });

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "sarees", label: "Sarees" },
    { value: "accessories", label: "Accessories" },
  ];

  const subcategories = [
    { value: "all", label: "All Subcategories" },
    // Saree subcategories
    { value: "silk", label: "Silk Sarees" },
    { value: "cotton", label: "Cotton Sarees" },
    { value: "handloom", label: "Handloom Sarees" },
    { value: "festive", label: "Festive Sarees" },
    // Accessories subcategories
    { value: "jumkas", label: "Jumkas" },
    { value: "chains", label: "Invisible Chains" },
    { value: "clips", label: "Hair Clips" },
    { value: "bands", label: "Bands" },
  ];

  const sortOptions = [
    { value: "popularity", label: "Popularity" },
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "name", label: "Name: A to Z" },
  ];

  const clearFilters = () => {
    setCategoryFilter("all");
    setSubcategoryFilter("all");
    setLocalSearchQuery("");
    setSearchQuery("");
    setSortBy("popularity");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-testid="all-products-title">
            All Products
          </h1>
          <p className="text-lg text-gray-600" data-testid="all-products-description">
            Explore our complete collection of traditional sarees and elegant accessories
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8" data-testid="filters-section">
          <div className="flex items-center gap-4 mb-6">
            <Filter className="h-5 w-5 text-gray-500" />
            <h2 className="font-semibold text-lg text-gray-900">Filter & Search</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <Input
                type="text"
                placeholder="Search products..."
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="products-search-input"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            </div>

            {/* Category Filter */}
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger data-testid="category-filter">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value} data-testid={`category-option-${category.value}`}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Subcategory Filter */}
            <Select value={subcategoryFilter} onValueChange={setSubcategoryFilter}>
              <SelectTrigger data-testid="subcategory-filter">
                <SelectValue placeholder="Subcategory" />
              </SelectTrigger>
              <SelectContent>
                {subcategories.map((subcategory) => (
                  <SelectItem key={subcategory.value} value={subcategory.value} data-testid={`subcategory-option-${subcategory.value}`}>
                    {subcategory.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger data-testid="sort-filter">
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

            {/* Clear Filters */}
            <Button 
              variant="outline" 
              onClick={clearFilters}
              className="w-full"
              data-testid="clear-filters-button"
            >
              Clear All
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-12" data-testid="products-loading">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
            <p className="text-gray-500 mt-4">Loading products...</p>
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-12" data-testid="products-empty">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters or search terms.</p>
            <Button onClick={clearFilters} data-testid="empty-clear-filters-button">
              Clear Filters
            </Button>
          </div>
        ) : (
          <>
            {/* Results Info */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600" data-testid="products-count">
                Showing {filteredAndSortedProducts.length} of {products.length} products
              </p>
              {(categoryFilter !== "all" || subcategoryFilter !== "all" || localSearchQuery || searchQuery) && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters}
                  className="text-brand-primary hover:text-brand-primary-dark"
                  data-testid="results-clear-filters-button"
                >
                  Clear all filters
                </Button>
              )}
            </div>
            
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-testid="products-grid">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Load More (if needed for pagination in future) */}
            {filteredAndSortedProducts.length >= 20 && (
              <div className="text-center mt-12">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="px-8"
                  data-testid="load-more-button"
                >
                  Load More Products
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
