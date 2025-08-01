import { useState } from "react";
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import ArrowForwardOutlined from '@mui/icons-material/ArrowForwardOutlined';
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined';
import CloseOutlined from '@mui/icons-material/CloseOutlined';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { SearchResult, SearchCategory } from "./SearchService";
import { useRouter } from "../Router";

interface SearchResultsProps {
  query: string;
  categories: SearchCategory[];
  recentSearches: SearchResult[];
  popularSearches: SearchResult[];
  onResultClick: (result: SearchResult) => void;
  onClose: () => void;
  onClearRecentSearches?: () => void;
}

export function SearchResults({ 
  query, 
  categories, 
  recentSearches, 
  popularSearches, 
  onResultClick,
  onClose,
  onClearRecentSearches
}: SearchResultsProps) {
  const { navigateTo } = useRouter();

  const handleResultClick = (result: SearchResult) => {
    onResultClick(result);
    
    if (result.action) {
      result.action();
    } else if (result.url) {
      const page = result.url.replace('/', '') as any;
      if (page && ['overview', 'countries', 'vaccines', 'statistics'].includes(page)) {
        navigateTo(page);
      }
    }
    
    onClose();
  };

  const ResultItem = ({ result }: { result: SearchResult }) => (
    <div
      className="flex items-center justify-between p-4 sm:p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors min-h-[60px] sm:min-h-[48px] active:bg-accent/75"
      onClick={() => handleResultClick(result)}
    >
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className="flex-shrink-0">
          {result.type === 'country' && <span className="text-lg">🌍</span>}
          {result.type === 'statistic' && <span className="text-lg">📊</span>}
          {result.type === 'page' && <span className="text-lg">📄</span>}
          {result.type === 'feature' && <span className="text-lg">⚡</span>}
          {result.type === 'alert' && <span className="text-lg">🚨</span>}
          {result.type === 'notification' && <span className="text-lg">🔔</span>}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{result.title}</p>
          <p className="text-xs text-muted-foreground truncate">{result.description}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2 flex-shrink-0">
        {result.metadata?.cases && (
          <Badge variant="secondary" className="text-xs hidden sm:flex">
            {result.metadata.cases.toLocaleString()} cases
          </Badge>
        )}
        <ArrowForwardOutlined className="h-2.5 w-2.5 text-muted-foreground" />
      </div>
    </div>
  );

  const CategorySection = ({ category }: { category: SearchCategory }) => (
    <div className="space-y-2">
      <div className="flex items-center space-x-2 px-4 sm:px-3">
        <span className="text-sm">{category.icon}</span>
        <h4 className="text-sm font-medium">{category.name}</h4>
        <Badge variant="outline" className="text-xs">
          {category.results.length}
        </Badge>
      </div>
      <div className="space-y-1">
        {category.results.map((result) => (
          <ResultItem key={result.id} result={result} />
        ))}
      </div>
    </div>
  );

  // Show empty state or suggestions when no query
  if (!query.trim()) {
    return (
      <div className="p-4 space-y-6">
        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AccessTimeOutlined className="h-3 w-3 text-muted-foreground" />
                <h4 className="text-sm font-medium">Recent Searches</h4>
              </div>
              {onClearRecentSearches && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClearRecentSearches}
                  className="h-auto p-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  <CloseOutlined className="h-2.5 w-2.5 mr-1" />
                  Clear
                </Button>
              )}
            </div>
            <div className="space-y-1">
              {recentSearches.map((result) => (
                <ResultItem key={result.id} result={result} />
              ))}
            </div>
          </div>
        )}

        {recentSearches.length > 0 && popularSearches.length > 0 && (
          <Separator />
        )}

        {/* Popular Searches */}
        {popularSearches.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <TrendingUpOutlined className="h-3 w-3 text-muted-foreground" />
              <h4 className="text-sm font-medium">Popular Searches</h4>
            </div>
            <div className="space-y-1">
              {popularSearches.map((result) => (
                <ResultItem key={result.id} result={result} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Show search results
  if (categories.length === 0) {
    return (
      <div className="p-8 text-center">
        <SearchOutlined className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
        <p className="text-muted-foreground">No results found for "{query}"</p>
        <p className="text-sm text-muted-foreground mt-1">
          Try searching for countries, statistics, or features
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="max-h-96">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Found {categories.reduce((total, cat) => total + cat.results.length, 0)} results for "{query}"
          </p>
        </div>
        
        {categories.map((category, index) => (
          <div key={category.id}>
            <CategorySection category={category} />
            {index < categories.length - 1 && <Separator className="my-4" />}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}