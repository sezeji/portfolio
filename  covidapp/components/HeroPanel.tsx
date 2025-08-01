import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, BarChart3, Shield, AlertTriangle, Heart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

const covidTrendData = [
  { name: 'Jan', cases: 120000, deaths: 3200, recovered: 95000, vaccinated: 2500000 },
  { name: 'Feb', cases: 95000, deaths: 2800, recovered: 110000, vaccinated: 3800000 },
  { name: 'Mar', cases: 75000, deaths: 2100, recovered: 88000, vaccinated: 5200000 },
  { name: 'Apr', cases: 65000, deaths: 1900, recovered: 72000, vaccinated: 6800000 },
  { name: 'May', cases: 45000, deaths: 1200, recovered: 58000, vaccinated: 8500000 },
  { name: 'Jun', cases: 35000, deaths: 850, recovered: 42000, vaccinated: 10200000 },
];

const vaccinationData = [
  { name: 'Jan', firstDose: 15, secondDose: 8, booster: 2 },
  { name: 'Feb', firstDose: 28, secondDose: 18, booster: 5 },
  { name: 'Mar', firstDose: 42, secondDose: 32, booster: 12 },
  { name: 'Apr', firstDose: 58, secondDose: 48, booster: 22 },
  { name: 'May', firstDose: 72, secondDose: 65, booster: 35 },
  { name: 'Jun', firstDose: 85, secondDose: 78, booster: 48 },
];

const globalStats = [
  { title: "Total Cases", value: "692M", change: "-2.3%", icon: BarChart3, trend: "down" },
  { title: "Active Cases", value: "12.8M", change: "-8.1%", icon: AlertTriangle, trend: "down" },
  { title: "Recovered", value: "665M", change: "+1.2%", icon: Heart, trend: "up" },
  { title: "Vaccinated", value: "5.55B", change: "+0.8%", icon: Shield, trend: "up" },
];

export function HeroPanel() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-6">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            COVID-19 Global Data
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Real-time tracking of the global COVID-19 pandemic status with comprehensive analytics and insights.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-4 py-2 rounded-lg">
            <TrendingUp className="h-4 w-4 mr-2" />
            Cases trending down
          </Badge>
          <Badge variant="outline" className="px-4 py-2 rounded-lg border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300">
            Last updated: July 29, 2025
          </Badge>
        </div>
      </div>

      {/* Global Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {globalStats.map((item) => {
          const Icon = item.icon;
          const isPositiveTrend = item.trend === "up";
          const trendColor = 
            item.title === "Recovered" || item.title === "Vaccinated" 
              ? (isPositiveTrend ? "text-green-600" : "text-red-600")
              : (isPositiveTrend ? "text-red-600" : "text-green-600");
          
          return (
            <Card key={item.title} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">{item.title}</CardTitle>
                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  <span className={`font-medium ${trendColor}`}>{item.change}</span>
                  <span className="ml-1">from last week</span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Data Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">Daily Cases Trend</CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Recovery rates are improving while new cases continue to decline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={covidTrendData}>
                <defs>
                  <linearGradient id="casesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0.05}/>
                  </linearGradient>
                  <linearGradient id="recoveredGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => {
                    if (value >= 1000000) return `${(value / 1000000).toFixed(0)}M`;
                    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
                    return value.toString();
                  }}
                />
                <Tooltip 
                  formatter={(value, name) => [value.toLocaleString(), name]}
                  labelStyle={{ fontSize: '12px', color: '#374151' }}
                  contentStyle={{ 
                    fontSize: '12px', 
                    backgroundColor: '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    color: '#374151'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="cases" 
                  stroke="#dc2626" 
                  fill="url(#casesGradient)" 
                  strokeWidth={2}
                  name="New Cases" 
                />
                <Area 
                  type="monotone" 
                  dataKey="recovered" 
                  stroke="#059669" 
                  fill="url(#recoveredGradient)" 
                  strokeWidth={2}
                  name="Recovered" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">Vaccination Progress</CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-gray-300">
              Global vaccination coverage by dose type and timeline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={vaccinationData} barCategoryGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  labelStyle={{ fontSize: '12px', color: '#374151' }}
                  contentStyle={{ 
                    fontSize: '12px',
                    backgroundColor: '#ffffff',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    color: '#374151'
                  }}
                />
                <Bar 
                  dataKey="firstDose" 
                  fill="#2563eb" 
                  name="First Dose" 
                  radius={[4, 4, 0, 0]} 
                />
                <Bar 
                  dataKey="secondDose" 
                  fill="#059669" 
                  name="Second Dose" 
                  radius={[4, 4, 0, 0]} 
                />
                <Bar 
                  dataKey="booster" 
                  fill="#7c3aed" 
                  name="Booster" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}