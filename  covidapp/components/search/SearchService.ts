export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'country' | 'statistic' | 'alert' | 'notification' | 'page' | 'feature';
  category: string;
  url?: string;
  action?: () => void;
  metadata?: Record<string, any>;
}

export interface SearchCategory {
  id: string;
  name: string;
  icon: string;
  results: SearchResult[];
}

class SearchService {
  private searchData: SearchResult[] = [];

  constructor() {
    this.initializeSearchData();
  }

  private initializeSearchData() {
    // Countries data
    const countries = [
      { name: "United States", cases: 103852304, deaths: 1127152, population: 331900000 },
      { name: "India", cases: 44690738, deaths: 530779, population: 1380000000 },
      { name: "France", cases: 38952039, deaths: 174571, population: 67390000 },
      { name: "Germany", cases: 36761139, deaths: 163248, population: 83240000 },
      { name: "Brazil", cases: 35948400, deaths: 688749, population: 215300000 },
      { name: "Japan", cases: 25007076, deaths: 73611, population: 125800000 },
      { name: "South Korea", cases: 25589364, deaths: 29066, population: 51780000 },
      { name: "Italy", cases: 24651886, deaths: 182469, population: 59550000 },
      { name: "United Kingdom", cases: 24262543, deaths: 198875, population: 67330000 },
      { name: "Russia", cases: 22610421, deaths: 384972, population: 144100000 }
    ];

    // Add countries to search data
    countries.forEach(country => {
      this.searchData.push({
        id: `country-${country.name.toLowerCase().replace(/\s+/g, '-')}`,
        title: country.name,
        description: `${country.cases.toLocaleString()} total cases, ${country.deaths.toLocaleString()} deaths`,
        type: 'country',
        category: 'Countries',
        url: '/countries',
        metadata: country
      });
    });

    // Statistics and metrics
    const statistics = [
      {
        id: 'global-cases',
        title: 'Global COVID-19 Cases',
        description: 'Total confirmed cases worldwide',
        type: 'statistic' as const,
        category: 'Statistics',
        url: '/statistics'
      },
      {
        id: 'global-deaths',
        title: 'Global COVID-19 Deaths',
        description: 'Total deaths worldwide',
        type: 'statistic' as const,
        category: 'Statistics',
        url: '/statistics'
      },
      {
        id: 'vaccination-rate',
        title: 'Global Vaccination Rate',
        description: 'Percentage of population vaccinated',
        type: 'statistic' as const,
        category: 'Vaccines',
        url: '/vaccines'
      },
      {
        id: 'daily-cases',
        title: 'Daily New Cases',
        description: 'New cases reported today',
        type: 'statistic' as const,
        category: 'Statistics',
        url: '/overview'
      }
    ];

    this.searchData.push(...statistics);

    // Pages and features
    const pages = [
      {
        id: 'overview-page',
        title: 'Dashboard Overview',
        description: 'Main dashboard with global COVID-19 statistics',
        type: 'page' as const,
        category: 'Navigation',
        url: '/overview'
      },
      {
        id: 'countries-page',
        title: 'Countries',
        description: 'Country-specific COVID-19 data and statistics',
        type: 'page' as const,
        category: 'Navigation',
        url: '/countries'
      },
      {
        id: 'vaccines-page',
        title: 'Vaccines',
        description: 'Global vaccination statistics and progress',
        type: 'page' as const,
        category: 'Navigation',
        url: '/vaccines'
      },
      {
        id: 'statistics-page',
        title: 'Advanced Statistics',
        description: 'Detailed analytics and historical trends',
        type: 'page' as const,
        category: 'Navigation',
        url: '/statistics'
      }
    ];

    this.searchData.push(...pages);

    // Features
    const features = [
      {
        id: 'create-alert',
        title: 'Create Alert',
        description: 'Set up COVID-19 monitoring alerts',
        type: 'feature' as const,
        category: 'Features',
        action: () => {
          // This will be handled by the Navigation component
          window.dispatchEvent(new CustomEvent('open-alert-dialog'));
        }
      },
      {
        id: 'notifications',
        title: 'Notifications',
        description: 'View your COVID-19 alerts and updates',
        type: 'feature' as const,
        category: 'Features'
      },
      {
        id: 'dark-mode',
        title: 'Dark Mode',
        description: 'Toggle between light and dark themes',
        type: 'feature' as const,
        category: 'Settings'
      }
    ];

    this.searchData.push(...features);
  }

  search(query: string): SearchCategory[] {
    if (!query.trim()) {
      return [];
    }

    const lowercaseQuery = query.toLowerCase();
    const results = this.searchData.filter(item => 
      item.title.toLowerCase().includes(lowercaseQuery) ||
      item.description.toLowerCase().includes(lowercaseQuery) ||
      item.category.toLowerCase().includes(lowercaseQuery)
    );

    // Group results by category
    const categoriesMap = new Map<string, SearchResult[]>();
    
    results.forEach(result => {
      if (!categoriesMap.has(result.category)) {
        categoriesMap.set(result.category, []);
      }
      categoriesMap.get(result.category)!.push(result);
    });

    // Convert to SearchCategory array
    const categories: SearchCategory[] = [];
    
    categoriesMap.forEach((results, categoryName) => {
      const icon = this.getCategoryIcon(categoryName);
      categories.push({
        id: categoryName.toLowerCase().replace(/\s+/g, '-'),
        name: categoryName,
        icon,
        results: results.slice(0, 5) // Limit results per category
      });
    });

    // Sort categories by priority
    const priorityOrder = ['Navigation', 'Countries', 'Statistics', 'Vaccines', 'Features', 'Settings'];
    categories.sort((a, b) => {
      const aIndex = priorityOrder.indexOf(a.name);
      const bIndex = priorityOrder.indexOf(b.name);
      return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
    });

    return categories;
  }

  private getCategoryIcon(category: string): string {
    switch (category) {
      case 'Countries': return '🌍';
      case 'Statistics': return '📊';
      case 'Vaccines': return '💉';
      case 'Navigation': return '🧭';
      case 'Features': return '⚡';
      case 'Settings': return '⚙️';
      default: return '📄';
    }
  }

  getRecentSearches(): SearchResult[] {
    // In a real app, this would come from localStorage or a database
    return [
      {
        id: 'recent-us',
        title: 'United States',
        description: 'COVID-19 statistics for United States',
        type: 'country',
        category: 'Recent',
        url: '/countries'
      },
      {
        id: 'recent-vaccines',
        title: 'Vaccines',
        description: 'Global vaccination data',
        type: 'page',
        category: 'Recent',
        url: '/vaccines'
      }
    ];
  }

  getPopularSearches(): SearchResult[] {
    return [
      {
        id: 'popular-global-cases',
        title: 'Global Cases',
        description: 'Total worldwide cases',
        type: 'statistic',
        category: 'Popular',
        url: '/overview'
      },
      {
        id: 'popular-vaccination-rate',
        title: 'Vaccination Rate',
        description: 'Global vaccination progress',
        type: 'statistic',
        category: 'Popular',
        url: '/vaccines'
      },
      {
        id: 'popular-create-alert',
        title: 'Create Alert',
        description: 'Set up monitoring alerts',
        type: 'feature',
        category: 'Popular',
        action: () => {
          window.dispatchEvent(new CustomEvent('open-alert-dialog'));
        }
      }
    ];
  }
}

export const searchService = new SearchService();