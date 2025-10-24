import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";
import type { CreatorType, Category } from "@shared/schema";

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedType: CreatorType;
  onTypeChange: (type: CreatorType) => void;
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const types: CreatorType[] = ["All", "Creator", "Builder", "Influencer"];
const categories: Category[] = ["All", "Zora", "Base", "Farcaster", "Clanker", "Pumpfun"];

export function SearchAndFilters({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedCategory,
  onCategoryChange,
}: SearchAndFiltersProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-4">
      <div className="relative max-w-xl">
        {loading ? (
          <Skeleton className="h-10 w-full rounded-md" />
        ) : (
          <>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search creators by name or handle..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 h-10"
              data-testid="input-search"
            />
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground font-medium">Type:</span>
          <div className="flex gap-2 flex-wrap">
            {loading ? (
              <Skeleton className="h-8 w-20 rounded-full" />
            ) : (
              types.map((type) => (
                <Badge
                  key={type}
                  variant={selectedType === type ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => onTypeChange(type)}
                  data-testid={`filter-type-${type.toLowerCase()}`}
                >
                  {type}
                  {selectedType === type && selectedType !== "All" && (
                    <X className="ml-1.5 h-3 w-3" />
                  )}
                </Badge>
              ))
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground font-medium">Category:</span>
          <div className="flex gap-2 flex-wrap">
            {loading ? (
              <Skeleton className="h-8 w-20 rounded-full" />
            ) : (
              categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => onCategoryChange(category)}
                  data-testid={`filter-category-${category.toLowerCase()}`}
                >
                  {category}
                  {selectedCategory === category && selectedCategory !== "All" && (
                    <X className="ml-1.5 h-3 w-3" />
                  )}
                </Badge>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}