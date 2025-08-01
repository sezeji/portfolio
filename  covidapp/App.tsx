import { Navigation } from "./components/Navigation";
import { RouterProvider, useRouter } from "./components/Router";
import { OverviewPage } from "./components/pages/OverviewPage";
import { CountriesPage } from "./components/pages/CountriesPage";
import { VaccinesPage } from "./components/pages/VaccinesPage";
import { StatisticsPage } from "./components/pages/StatisticsPage";
import { ToastNotifications } from "./components/notifications/ToastNotifications";

function AppContent() {
  const { currentPage } = useRouter();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "overview":
        return <OverviewPage />;
      case "countries":
        return <CountriesPage />;
      case "vaccines":
        return <VaccinesPage />;
      case "statistics":
        return <StatisticsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {renderCurrentPage()}
        </div>
      </main>

      {/* Toast Notifications */}
      <ToastNotifications />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}