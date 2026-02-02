import { Layout } from "@/components/layout/Layout";
import { PageBanner } from "@/components/layout/PageBanner";
import { motion } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Filter, Clock, ChevronDown, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { getTests, Test } from "@/services/testService";
import { getCategoryConfig } from "@/lib/categoryConfig";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = [
  { id: "hematology", name: "Hematology" },
  { id: "biochemistry", name: "Biochemistry" },
  { id: "cytology", name: "Cytology" },
  { id: "hormones", name: "Hormones" },
  { id: "molecular", name: "Molecular Testing" },
  { id: "culture", name: "Culture & Sensitivity" },
  { id: "packages", name: "Health Packages" },
];

const reportTimes = [
  { id: "same-day", name: "Same Day" },
  { id: "24-hours", name: "24 Hours" },
  { id: "48-hours", name: "48 Hours" },
];

const priceRanges = [
  { id: "0-500", name: "Under ₹500", min: 0, max: 500 },
  { id: "500-1000", name: "₹500 - ₹1,000", min: 500, max: 1000 },
  { id: "1000-2000", name: "₹1,000 - ₹2,000", min: 1000, max: 2000 },
  { id: "2000+", name: "Above ₹2,000", min: 2000, max: Infinity },
];

const Tests = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get("category") ? [searchParams.get("category")!] : []
  );
  const [selectedReportTimes, setSelectedReportTimes] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [fastingOnly, setFastingOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(searchParams.get("filters") === "true");
  const [allTests, setAllTests] = useState<Test[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);


  useEffect(() => {
    const fetchTests = async () => {
      try {
        const response = await getTests();
        setAllTests(response.data);
      } catch (error) {
        console.error('Failed to fetch tests:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTests();
  }, []);

  const filteredTests = useMemo(() => {
    return allTests.filter((test) => {
      // Search filter
      if (searchQuery && !test.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !test.code.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(test.category)) {
        return false;
      }
      // Report time filter
      if (selectedReportTimes.length > 0 && !selectedReportTimes.includes(test.reportTime)) {
        return false;
      }
      // Price filter
      if (selectedPriceRanges.length > 0) {
        const inRange = selectedPriceRanges.some((rangeId) => {
          const range = priceRanges.find((r) => r.id === rangeId);
          return range && test.price >= range.min && test.price < range.max;
        });
        if (!inRange) return false;
      }
      // Fasting filter
      if (fastingOnly && !test.fasting) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedCategories, selectedReportTimes, selectedPriceRanges, fastingOnly, allTests]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredTests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedTests = filteredTests.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategories, selectedReportTimes, selectedPriceRanges, fastingOnly, itemsPerPage]);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | 'ellipsis')[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const toggleReportTime = (id: string) => {
    setSelectedReportTimes((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const togglePriceRange = (id: string) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedReportTimes([]);
    setSelectedPriceRanges([]);
    setFastingOnly(false);
    setSearchQuery("");
    setCurrentPage(1);
  };

  const hasActiveFilters = selectedCategories.length > 0 || selectedReportTimes.length > 0 || 
    selectedPriceRanges.length > 0 || fastingOnly || searchQuery;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero py-6 sm:py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="text-center text-primary-foreground">
            <h1 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-3">
              Our Tests & Health Packages
            </h1>
            <p className="text-primary-foreground/90 text-xs sm:text-sm md:text-base mb-4 sm:mb-5">
              Browse our comprehensive range of diagnostic tests
            </p>
            {/* Search */}
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search tests by name or code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 sm:h-11 md:h-12 pl-9 sm:pl-11 pr-3 sm:pr-4 text-foreground rounded-xl bg-card border-0 shadow-card text-xs sm:text-sm md:text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 bg-background min-h-screen">
        <div className="container mx-auto px-4">
          <div className="lg:flex gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-semibold text-foreground">Filters</h3>
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-xs text-primary hover:underline">
                      Clear all
                    </button>
                  )}
                </div>

                {/* Categories */}
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <h4 className="font-medium text-foreground text-sm mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <div key={cat.id} className="flex items-center gap-2">
                        <Checkbox
                          id={cat.id}
                          checked={selectedCategories.includes(cat.id)}
                          onCheckedChange={() => toggleCategory(cat.id)}
                        />
                        <Label htmlFor={cat.id} className="text-sm text-muted-foreground cursor-pointer">
                          {cat.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Fasting */}
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <h4 className="font-medium text-foreground text-sm mb-3">Preparation</h4>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="fasting"
                      checked={fastingOnly}
                      onCheckedChange={() => setFastingOnly(!fastingOnly)}
                    />
                    <Label htmlFor="fasting" className="text-sm text-muted-foreground cursor-pointer">
                      Fasting Required
                    </Label>
                  </div>
                </div>

                {/* Report Time */}
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <h4 className="font-medium text-foreground text-sm mb-3">Report Time</h4>
                  <div className="space-y-2">
                    {reportTimes.map((time) => (
                      <div key={time.id} className="flex items-center gap-2">
                        <Checkbox
                          id={time.id}
                          checked={selectedReportTimes.includes(time.id)}
                          onCheckedChange={() => toggleReportTime(time.id)}
                        />
                        <Label htmlFor={time.id} className="text-sm text-muted-foreground cursor-pointer">
                          {time.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <h4 className="font-medium text-foreground text-sm mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <div key={range.id} className="flex items-center gap-2">
                        <Checkbox
                          id={range.id}
                          checked={selectedPriceRanges.includes(range.id)}
                          onCheckedChange={() => togglePriceRange(range.id)}
                        />
                        <Label htmlFor={range.id} className="text-sm text-muted-foreground cursor-pointer">
                          {range.name}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full justify-between"
              >
                <span className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs">
                      {selectedCategories.length + selectedReportTimes.length + selectedPriceRanges.length + (fastingOnly ? 1 : 0)}
                    </span>
                  )}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
              </Button>

              {/* Mobile Filters Dropdown */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-4 rounded-xl bg-card border border-border/50 space-y-4"
                >
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-sm text-primary hover:underline">
                      Clear all filters
                    </button>
                  )}
                  {/* Categories */}
                  <div>
                    <h4 className="font-medium text-foreground text-sm mb-2">Categories</h4>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => toggleCategory(cat.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                            selectedCategories.includes(cat.id)
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Test Cards Grid */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <p className="text-sm text-muted-foreground">
                  {isLoading ? "Loading tests..." : (
                    <>
                      Showing {startIndex + 1}-{Math.min(endIndex, filteredTests.length)} of {filteredTests.length} test{filteredTests.length !== 1 ? "s" : ""}
                    </>
                  )}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Show:</span>
                  <Select value={String(itemsPerPage)} onValueChange={(val) => setItemsPerPage(Number(val))}>
                    <SelectTrigger className="w-20 h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12</SelectItem>
                      <SelectItem value="24">24</SelectItem>
                      <SelectItem value="48">48</SelectItem>
                      <SelectItem value="96">96</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : filteredTests.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground mb-4">No tests found matching your criteria.</p>
                  <Button variant="outline" onClick={clearFilters}>
                    <X className="w-4 h-4" />
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {paginatedTests.map((test, index) => {
                      const catConfig = getCategoryConfig(test.category);
                      const CategoryIcon = catConfig.icon;
                      return (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-card transition-all group overflow-hidden"
                      >
                        {/* Category Image Header */}
                        <div className={`h-20 bg-gradient-to-br ${catConfig.gradient} flex items-center justify-center`}>
                          <CategoryIcon className="w-10 h-10 text-white/90" />
                        </div>
                        
                        <div className="p-5">
                          <div className="flex items-start justify-between mb-3">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${catConfig.bgClass} ${catConfig.textClass} text-xs font-medium`}>
                              <CategoryIcon className="w-3 h-3" />
                              {catConfig.label}
                            </span>
                            {test.fasting && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs">
                                Fasting
                              </span>
                            )}
                          </div>

                          <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
                            {test.name}
                          </h3>

                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {test.description}
                          </p>

                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                              {test.reportTime === "same-day" ? "Same Day" : 
                               test.reportTime === "24-hours" ? "24 Hours" : "48 Hours"}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-2">
                              <span className="text-xl font-heading font-bold text-foreground">
                                ₹{test.price}
                              </span>
                              <span className="text-sm text-muted-foreground line-through">
                                ₹{test.originalPrice}
                              </span>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                              <Link to={`/tests/${test.id}`}>
                                Book
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                      );
                    })}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-10 p-4 rounded-2xl bg-card border border-border/50 shadow-soft">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        {/* Page Info */}
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Showing</span>
                          <span className="font-semibold text-foreground">{startIndex + 1}-{Math.min(endIndex, filteredTests.length)}</span>
                          <span className="text-muted-foreground">of</span>
                          <span className="font-semibold text-foreground">{filteredTests.length}</span>
                          <span className="text-muted-foreground hidden sm:inline">tests</span>
                        </div>
                        
                        {/* Pagination Controls */}
                        <Pagination>
                          <PaginationContent className="gap-1">
                            <PaginationItem>
                              <PaginationPrevious 
                                onClick={() => handlePageChange(currentPage - 1)}
                                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-secondary"}
                              />
                            </PaginationItem>
                            
                            {/* Mobile: Show current/total */}
                            <PaginationItem className="sm:hidden">
                              <span className="flex items-center gap-1 px-3 h-9 text-sm font-medium">
                                <span className="text-primary">{currentPage}</span>
                                <span className="text-muted-foreground">/</span>
                                <span>{totalPages}</span>
                              </span>
                            </PaginationItem>
                            
                            {/* Desktop: Show page numbers */}
                            {getPageNumbers().map((page, idx) => (
                              <PaginationItem key={idx} className="hidden sm:block">
                                {page === 'ellipsis' ? (
                                  <PaginationEllipsis />
                                ) : (
                                  <PaginationLink
                                    onClick={() => handlePageChange(page)}
                                    isActive={currentPage === page}
                                    className="cursor-pointer"
                                  >
                                    {page}
                                  </PaginationLink>
                                )}
                              </PaginationItem>
                            ))}
                            
                            <PaginationItem>
                              <PaginationNext 
                                onClick={() => handlePageChange(currentPage + 1)}
                                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-secondary"}
                              />
                            </PaginationItem>
                          </PaginationContent>
                        </Pagination>
                        
                        {/* Page Jump - Desktop only */}
                        <div className="hidden md:flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Go to</span>
                          <Select 
                            value={String(currentPage)} 
                            onValueChange={(val) => handlePageChange(Number(val))}
                          >
                            <SelectTrigger className="w-16 h-9">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <SelectItem key={page} value={String(page)}>
                                  {page}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Tests;
