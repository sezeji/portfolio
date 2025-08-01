import { Search, Plus, Bell, Settings, User, LogOut, BarChart3, Moon, Sun, HelpCircle, Shield, CreditCard, Users, FileText, CheckCheck, Trash2, Clock, X, Menu } from 'lucide-react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger, 
  DropdownMenuLabel, 
  DropdownMenuGroup 
} from "./ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./ui/sheet";
import { useRouter } from "./Router";
import { useState, useEffect, useRef } from "react";
import { AlertDialog } from "./alerts/AlertDialog";
import { NewAlert } from "./alerts/types";
import { notificationService } from "./notifications/NotificationService";
import { NotificationStats, Notification } from "./notifications/types";
import { searchService, SearchResult } from "./search/SearchService";
import { SearchResults } from "./search/SearchResults";

export function Navigation() {
  const { currentPage, navigateTo } = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAlertDialogOpen, setIsAlertDialogOpen] = useState(false);
  const [alerts, setAlerts] = useState<NewAlert[]>([]);
  const [notificationStats, setNotificationStats] = useState<NotificationStats | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [recentSearches, setRecentSearches] = useState<SearchResult[]>([]);
  const [popularSearches, setPopularSearches] = useState<SearchResult[]>([]);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  const navItems = [
    { id: "overview" as const, label: "Overview" },
    { id: "countries" as const, label: "Countries" },
    { id: "vaccines" as const, label: "Vaccines" },
    { id: "statistics" as const, label: "Statistics" },
  ];

  useEffect(() => {
    const unsubscribe = notificationService.subscribe((newNotifications) => {
      setNotifications(newNotifications);
      setNotificationStats(notificationService.getStats());
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    // Load initial search data
    setRecentSearches(searchService.getRecentSearches());
    setPopularSearches(searchService.getPopularSearches());

    // Listen for custom events to open alert dialog
    const handleOpenAlert = () => {
      setIsAlertDialogOpen(true);
    };

    window.addEventListener('open-alert-dialog', handleOpenAlert);
    return () => window.removeEventListener('open-alert-dialog', handleOpenAlert);
  }, []);

  useEffect(() => {
    // Perform search when query changes
    if (searchQuery.trim()) {
      const results = searchService.search(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    // Handle keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (window.innerWidth < 640) {
          setShowMobileSearch(true);
          setTimeout(() => mobileSearchInputRef.current?.focus(), 100);
        } else {
          searchInputRef.current?.focus();
          setShowSearchResults(true);
        }
      }
      if (e.key === 'Escape') {
        setShowSearchResults(false);
        setShowMobileSearch(false);
        searchInputRef.current?.blur();
        mobileSearchInputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleAlertCreate = (alert: NewAlert) => {
    setAlerts(prev => [...prev, alert]);
    
    // Add a notification about the new alert
    notificationService.addNotification({
      type: "system",
      title: "New Alert Created",
      message: `Alert "${alert.name}" has been created for ${alert.country}`,
      priority: "low"
    });
  };

  const handleUpdateAlert = (id: string, updates: Partial<NewAlert>) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, ...updates } : alert
    ));
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const handleMarkAsRead = (id: string) => {
    notificationService.markAsRead(id);
  };

  const handleMarkAllAsRead = () => {
    notificationService.markAllAsRead();
  };

  const handleSearchFocus = () => {
    setIsSearchFocused(true);
    setShowSearchResults(true);
  };

  const handleSearchBlur = () => {
    // Delay hiding to allow clicks on results
    setTimeout(() => {
      setIsSearchFocused(false);
      if (!searchQuery.trim()) {
        setShowSearchResults(false);
      }
    }, 200);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(true);
  };

  const handleSearchResultClick = (result: SearchResult) => {
    // Add to recent searches (in a real app, this would be persisted)
    setRecentSearches(prev => {
      const filtered = prev.filter(item => item.id !== result.id);
      return [result, ...filtered].slice(0, 5);
    });
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setShowSearchResults(false);
    setShowMobileSearch(false);
    searchInputRef.current?.focus();
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    // In a real app, this would also clear from persistent storage
  };

  const handleMobileNavClick = (pageId: any) => {
    navigateTo(pageId);
    setIsMobileMenuOpen(false);
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert": return "🚨";
      case "system": return "⚙️";
      case "warning": return "⚠️";
      case "info": return "ℹ️";
      default: return "📢";
    }
  };

  const activeAlertsCount = alerts.filter(alert => alert.isActive).length;
  const unreadNotificationsCount = notificationStats?.unread || 0;
  const recentNotifications = notifications.slice(0, 5); // Show only 5 recent notifications

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 dark:bg-gray-900/95 dark:border-gray-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer rounded-lg p-2 -m-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" onClick={() => navigateTo("overview")}>
              <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-sm">
                <BarChart3 className="h-4 w-4" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">C19</span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 ml-8 mr-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`relative transition-all px-4 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                    currentPage === item.id
                      ? "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {/* Desktop Search */}
              <div className="relative hidden md:block">
                <Popover open={showSearchResults} onOpenChange={setShowSearchResults}>
                  <PopoverTrigger asChild>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input 
                        ref={searchInputRef}
                        placeholder="Search..."
                        className="pl-10 pr-10 w-80 border-gray-300 bg-white/50 text-gray-900 rounded-lg focus:bg-white dark:bg-gray-800/50 dark:text-white dark:focus:bg-gray-800 dark:border-gray-600 transition-all"
                        value={searchQuery}
                        onChange={handleSearchChange}
                        onFocus={handleSearchFocus}
                        onBlur={handleSearchBlur}
                      />
                      {searchQuery && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 rounded-md"
                          onClick={handleClearSearch}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      )}
                      {!searchQuery && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <Badge variant="outline" className="text-xs border-gray-300 dark:border-gray-600 rounded-sm">
                            ⌘K
                          </Badge>
                        </div>
                      )}
                    </div>
                  </PopoverTrigger>
                  <PopoverContent 
                    className="w-80 p-0 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg shadow-lg" 
                    align="start"
                    side="bottom"
                    sideOffset={8}
                    onOpenAutoFocus={(e) => e.preventDefault()}
                  >
                    <SearchResults
                      query={searchQuery}
                      categories={searchResults}
                      recentSearches={recentSearches}
                      popularSearches={popularSearches}
                      onResultClick={handleSearchResultClick}
                      onClose={() => setShowSearchResults(false)}
                      onClearRecentSearches={handleClearRecentSearches}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Mobile Search Button */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden h-10 w-10 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                onClick={() => setShowMobileSearch(true)}
              >
                <Search className="h-4 w-4" />
              </Button>
              
              {/* Add Alert Button - Hidden on small screens */}
              <Button 
                onClick={() => setIsAlertDialogOpen(true)}
                className="hidden sm:flex cursor-pointer bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm hover:shadow-md transition-all"
                size="sm"
              >
                <Plus className="h-4 w-4 mr-2" />
                <span className="hidden lg:inline">Add Alert</span>
                <span className="lg:hidden">Alert</span>
              </Button>

              {/* Notifications */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative h-10 w-10 cursor-pointer rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Bell className="h-4 w-4" />
                    {unreadNotificationsCount > 0 && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 text-white">
                        {unreadNotificationsCount > 9 ? "9+" : unreadNotificationsCount}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-96 max-w-[calc(100vw-2rem)] p-0 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg shadow-lg" align="end" sideOffset={8}>
                  <div className="p-6 pb-0">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {unreadNotificationsCount} unread of {notifications.length} total
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-1 flex-shrink-0 ml-2">
                        {unreadNotificationsCount > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleMarkAllAsRead}
                            className="h-8 w-8 p-0 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <CheckCheck className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Notifications List */}
                  {recentNotifications.length === 0 ? (
                    <div className="text-center py-12 px-6">
                      <Bell className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-sm">No notifications yet</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                        You'll see alerts and updates here when they arrive
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="px-6 pb-6">
                        <ScrollArea className="h-80 w-full">
                          <div className="space-y-3 pr-2">
                            {recentNotifications.map((notification) => (
                              <div
                                key={notification.id}
                                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                                  !notification.isRead ? 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800' : 'bg-gray-50 border-gray-200 dark:bg-gray-700 dark:border-gray-600'
                                }`}
                                onClick={() => handleMarkAsRead(notification.id)}
                              >
                                <div className="flex items-start space-x-3">
                                  <span className="text-lg flex-shrink-0">
                                    {getNotificationIcon(notification.type)}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                      <p className="text-sm font-medium truncate pr-2 text-gray-900 dark:text-white">
                                        {notification.title}
                                      </p>
                                      {!notification.isRead && (
                                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                                      )}
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">
                                      {notification.message}
                                    </p>
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center space-x-1">
                                        <Clock className="h-3 w-3 text-gray-400" />
                                        <span className="text-xs text-gray-400">
                                          {formatTimeAgo(notification.timestamp)}
                                        </span>
                                      </div>
                                      <Badge 
                                        variant={notification.priority === "high" || notification.priority === "critical" ? "destructive" : "secondary"}
                                        className="text-xs flex-shrink-0 rounded-sm"
                                      >
                                        {notification.priority}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      </div>
                      
                      {notifications.length > 5 && (
                        <div className="text-center py-4 px-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {notifications.length - 5} more notifications...
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </PopoverContent>
              </Popover>

              {/* Account Avatar Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    className="relative h-10 w-10 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <Avatar className="h-8 w-8 cursor-pointer">
                      <AvatarImage 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop&crop=face&auto=format&q=85" 
                        alt="Dr. John Smith"
                      />
                      <AvatarFallback className="bg-blue-600 text-white">
                        JS
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg shadow-lg" align="end" sideOffset={8}>
                  <DropdownMenuLabel className="font-normal p-4">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none text-gray-900 dark:text-white">Dr. John Smith</p>
                      <p className="text-xs leading-none text-gray-500 dark:text-gray-400">
                        john.smith@healthorg.gov
                      </p>
                      <div className="flex items-center space-x-2 mt-3">
                        <Badge variant="secondary" className="text-xs rounded-sm">
                          <Shield className="h-3 w-3 mr-1" />
                          Admin
                        </Badge>
                        <Badge variant="outline" className="text-xs rounded-sm">
                          WHO Verified
                        </Badge>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  
                  <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                  
                  <DropdownMenuGroup className="p-2">
                    <DropdownMenuItem className="cursor-pointer">
                      <User className="mr-3 h-4 w-4" />
                      <span className="text-sm">My Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <CreditCard className="mr-3 h-4 w-4" />
                      <span className="text-sm">Subscription</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Users className="mr-3 h-4 w-4" />
                      <span className="text-sm">Team Management</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  
                  <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                  
                  <DropdownMenuGroup className="p-2">
                    <DropdownMenuItem className="cursor-pointer">
                      <Settings className="mr-3 h-4 w-4" />
                      <span className="text-sm">Preferences</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={toggleTheme} className="cursor-pointer">
                      {isDarkMode ? (
                        <Sun className="mr-3 h-4 w-4" />
                      ) : (
                        <Moon className="mr-3 h-4 w-4" />
                      )}
                      <span className="text-sm">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <Bell className="mr-3 h-4 w-4" />
                      <span className="text-sm">Notification Settings</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  
                  <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                  
                  <DropdownMenuGroup className="p-2">
                    <DropdownMenuItem className="cursor-pointer">
                      <FileText className="mr-3 h-4 w-4" />
                      <span className="text-sm">Documentation</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer">
                      <HelpCircle className="mr-3 h-4 w-4" />
                      <span className="text-sm">Help & Support</span>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  
                  <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                  
                  <div className="p-2">
                    <DropdownMenuItem className="cursor-pointer text-red-600 dark:text-red-400">
                      <LogOut className="mr-3 h-4 w-4" />
                      <span className="text-sm">Sign Out</span>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu Button */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden h-10 w-10 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 p-0 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
                  <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navigate between different sections of the COVID-19 dashboard
                  </SheetDescription>
                  <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-sm">
                          <BarChart3 className="h-4 w-4" />
                        </div>
                        <span className="text-xl font-bold text-gray-900 dark:text-white">C19</span>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-auto py-6">
                      <nav className="space-y-2 px-6">
                        {navItems.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => handleMobileNavClick(item.id)}
                            className={`w-full text-left px-4 py-3 rounded-lg transition-all cursor-pointer ${
                              currentPage === item.id
                                ? "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20 font-medium"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800"
                            }`}
                          >
                            <span className="text-base">{item.label}</span>
                          </button>
                        ))}
                      </nav>
                      
                      <div className="px-6 mt-6">
                        <Button 
                          onClick={() => {
                            setIsAlertDialogOpen(true);
                            setIsMobileMenuOpen(false);
                          }}
                          className="w-full cursor-pointer bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
                          size="sm"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Alert
                        </Button>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="fixed inset-0 z-50 bg-black/50 md:hidden">
          <div className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  ref={mobileSearchInputRef}
                  placeholder="Search..."
                  className="pl-10 pr-10 bg-white dark:bg-gray-800 rounded-lg text-gray-900 dark:text-white"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  autoFocus
                />
                {searchQuery && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 rounded-md"
                    onClick={handleClearSearch}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMobileSearch(false)}
                className="rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="pt-20 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
              <SearchResults
                query={searchQuery}
                categories={searchResults}
                recentSearches={recentSearches}
                popularSearches={popularSearches}
                onResultClick={handleSearchResultClick}
                onClose={() => setShowMobileSearch(false)}
                onClearRecentSearches={handleClearRecentSearches}
              />
            </div>
          </div>
        </div>
      )}

      <AlertDialog
        open={isAlertDialogOpen}
        onOpenChange={setIsAlertDialogOpen}
        onAlertCreate={handleAlertCreate}
      />
    </>
  );
}