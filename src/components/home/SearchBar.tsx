import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";

const popularTests = [
  { name: "CBC", price: 200 },
  { name: "LFT", price: 300 },
  { name: "KFT", price: 300 },
  { name: "Lipid Profile", price: 300 },
  { name: "Thyroid Panel", price: 300 },
  { name: "Vitamin D", price: 800 },
  { name: "Vitamin B12", price: 600 },
  { name: "HbA1c", price: 300 },
  { name: "TSH", price: 150 },
];

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLFormElement>(null);
  const navigate = useNavigate();

  const filteredSuggestions = query.length > 0 
    ? popularTests.filter(test =>
        test.name.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tests?search=${encodeURIComponent(query.trim())}`);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (testName: string) => {
    navigate(`/tests?search=${encodeURIComponent(testName)}`);
    setShowSuggestions(false);
    setQuery("");
  };

  const handleClear = () => {
    setQuery("");
    setShowSuggestions(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <form ref={containerRef} onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        <Input
          type="text"
          placeholder="Search 500+ tests and packages..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => query && setShowSuggestions(true)}
          className="w-full h-14 pl-12 pr-36 text-base rounded-2xl bg-card border-2 border-border/50 shadow-soft focus:border-primary focus:shadow-card transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-28 top-1/2 -translate-y-1/2 p-1.5 hover:bg-secondary rounded-full transition-colors z-10"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Search
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg z-50 overflow-hidden">
          {filteredSuggestions.map((test, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleSuggestionClick(test.name)}
              className="w-full px-4 py-3 text-left hover:bg-secondary transition-colors flex items-center justify-between border-b border-border/50 last:border-b-0"
            >
              <span className="font-medium text-foreground">{test.name}</span>
              <span className="text-sm text-accent font-semibold">₹{test.price}</span>
            </button>
          ))}
        </div>
      )}

      {/* Popular Tests Quick Links */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
        <span className="text-sm text-muted-foreground">Popular:</span>
        {["CBC ₹200", "LFT ₹300", "Thyroid ₹300", "Vitamin D ₹800"].map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleSuggestionClick(item.split(" ₹")[0])}
            className="px-3 py-1 text-xs font-medium bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground rounded-full transition-colors"
          >
            {item}
          </button>
        ))}
      </div>
    </form>
  );
}
