import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { BarChart3, Heart, Shield, TrendingDown, Users, AlertTriangle } from 'lucide-react';

const covidSummaryData = [
  {
    title: "Global Cases",
    description: "Total confirmed cases",
    value: "692.4M",
    subValue: "↓2.3% this week",
    progress: 85,
    icon: BarChart3,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    trend: "down"
  },
  {
    title: "Recovery Rate",
    description: "Global recovery percentage",
    value: "96.1%",
    subValue: "↑0.2% improvement",
    progress: 96,
    icon: Heart,
    color: "text-green-600",
    bgColor: "bg-green-50",
    trend: "up"
  },
  {
    title: "Vaccination Rate",
    description: "Population fully vaccinated",
    value: "68.2%",
    subValue: "5.55B doses given",
    progress: 68,
    icon: Shield,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    trend: "up"
  },
  {
    title: "Active Cases",
    description: "Currently infected",
    value: "12.8M",
    subValue: "↓8.1% declining",
    progress: 35,
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-50",
    trend: "down"
  },
  {
    title: "Mortality Rate",
    description: "Global death rate",
    value: "1.06%",
    subValue: "↓0.02% improved",
    progress: 15,
    icon: TrendingDown,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
    trend: "down"
  },
  {
    title: "Countries Affected",
    description: "Reporting cases",
    value: "195",
    subValue: "Global coverage",
    progress: 100,
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    trend: "stable"
  },
];

export function SummaryCards() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Health Metrics</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Key indicators and trends across global health data
          </p>
        </div>
        <Badge variant="outline" className="w-fit rounded-lg px-3 py-1 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300">
          Updated 2 hours ago
        </Badge>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {covidSummaryData.map((item) => {
          const Icon = item.icon;
          const isImproving = 
            (item.trend === "up" && (item.title === "Recovery Rate" || item.title === "Vaccination Rate")) ||
            (item.trend === "down" && (item.title === "Global Cases" || item.title === "Active Cases" || item.title === "Mortality Rate"));
          
          return (
            <Card key={item.title} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                <div className="min-w-0 flex-1 pr-4">
                  <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300 leading-tight">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-gray-500 dark:text-gray-400 leading-tight mt-1">
                    {item.description}
                  </CardDescription>
                </div>
                <div className={`p-3 rounded-lg ${item.bgColor} dark:${item.bgColor.replace('bg-', 'bg-').replace('-50', '-900/20')} flex-shrink-0 transition-transform duration-200 hover:scale-105`}>
                  <Icon className={`h-5 w-5 ${item.color} dark:${item.color.replace('text-', 'text-').replace('-600', '-400')}`} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</span>
                    <div className="text-right">
                      <span className={`text-xs font-medium ${
                        isImproving ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-300'
                      }`}>
                        {item.subValue}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Progress</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="relative">
                    <Progress 
                      value={item.progress} 
                      className="h-2 bg-gray-200 dark:bg-gray-700" 
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}