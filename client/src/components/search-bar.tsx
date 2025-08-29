import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onCategoryFilter: (category: string) => void;
}

const categories = ["Web Development", "Data Science", "Design", "Business", "AI & ML"];

export default function SearchBar({ onSearch, onCategoryFilter }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleSearch = () => {
    onSearch(query);
  };

  const handleCategoryClick = (category: string) => {
    const newCategory = selectedCategory === category ? "" : category;
    setSelectedCategory(newCategory);
    onCategoryFilter(newCategory);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for courses, topics, or instructors..."
            className="search-glow w-full px-6 py-4 pl-14 bg-card border border-border rounded-2xl shadow-lg focus:outline-none focus:border-primary transition-all duration-300 text-lg"
            data-testid="input-search"
          />
          <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Button
            onClick={handleSearch}
            className="btn-3d absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-secondary text-primary-foreground px-8 py-2 rounded-xl font-medium"
            data-testid="button-search"
          >
            Search
          </Button>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`category-tag transition-all duration-200 hover:scale-105 ${
                selectedCategory === category 
                  ? "ring-2 ring-accent ring-offset-2" 
                  : ""
              }`}
              data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
