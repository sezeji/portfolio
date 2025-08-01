import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlined from '@mui/icons-material/TrendingDownOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import DownloadOutlined from '@mui/icons-material/DownloadOutlined';
import WarningOutlined from '@mui/icons-material/WarningOutlined';
import GpsFixedOutlined from '@mui/icons-material/GpsFixedOutlined';
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, ScatterChart, Scatter, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const historicalData = [
  { date: "2020-03", cases: 750000, deaths: 35000, tests: 500000, hospitalizations: 45000 },
  { date: "2020-06", cases: 10200000, deaths: 510000, tests: 8500000, hospitalizations: 890000 },
  { date: "2020-09", cases: 31500000, deaths: 980000, tests: 45000000, hospitalizations: 1200000 },
  { date: "2020-12", cases: 85600000, deaths: 1850000, tests: 185000000, hospitalizations: 2100000 },
  { date: "2021-03", cases: 128000000, deaths: 2800000, tests: 385000000, hospitalizations: 1800000 },
  { date: "2021-06", cases: 178000000, deaths: 3850000, tests: 680000000, hospitalizations: 1200000 },
  { date: "2021-09", cases: 235000000, deaths: 4800000, tests: 1200000000, hospitalizations: 950000 },
  { date: "2021-12", cases: 290000000, deaths: 5450000, tests: 2100000000, hospitalizations: 1100000 },
  { date: "2022-03", cases: 458000000, deaths: 6050000, tests: 3800000000, hospitalizations: 850000 },
  { date: "2022-06", cases: 542000000, deaths: 6350000, tests: 5200000000, hospitalizations: 450000 },
  { date: "2022-09", cases: 612000000, deaths: 6530000, tests: 6800000000, hospitalizations: 320000 },
  { date: "2022-12", cases: 658000000, deaths: 6680000, tests: 8500000000, hospitalizations: 280000 },
  { date: "2023-03", cases: 683000000, deaths: 6780000, tests: 10200000000, hospitalizations: 245000 },
  { date: "2023-06", cases: 692400000, deaths: 6890000, tests: 12100000000, hospitalizations: 190000 },
];

const weeklyStats = [
  { week: "Week 1", cases: 245000, deaths: 3200, testPositivity: 8.5, rValue: 0.95 },
  { week: "Week 2", cases: 234000, deaths: 3100, testPositivity: 7.8, rValue: 0.92 },
  { week: "Week 3", cases: 198000, deaths: 2850, testPositivity: 6.9, rValue: 0.88 },
  { week: "Week 4", cases: 176000, deaths: 2650, testPositivity: 6.2, rValue: 0.85 },
];

const correlationData = [
  { vaccination: 45, cases: 85000, deaths: 1200 },
  { vaccination: 52, cases: 72000, deaths: 980 },
  { vaccination: 61, cases: 58000, deaths: 750 },
  { vaccination: 68, cases: 45000, deaths: 620 },
  { vaccination: 74, cases: 35000, deaths: 480 },
  { vaccination: 81, cases: 28000, deaths: 390 },
  { vaccination: 87, cases: 22000, deaths: 320 },
];

const riskFactors = [
  { factor: "Population Density", value: 85, fullMark: 100 },
  { factor: "Age Demographics", value: 72, fullMark: 100 },
  { factor: "Healthcare Capacity", value: 45, fullMark: 100 },
  { factor: "Vaccination Rate", value: 68, fullMark: 100 },
  { factor: "Economic Activity", value: 78, fullMark: 100 },
  { factor: "Social Mobility", value: 82, fullMark: 100 },
];

const keyMetrics = [
  { title: "Global R-Value", value: "0.85", change: "-0.05", status: "improving", icon: TrendingDownOutlined },
  { title: "Test Positivity Rate", value: "6.2%", change: "-1.3%", status: "improving", icon: TrendingDownOutlined },
  { title: "Hospital Capacity", value: "78%", change: "-5%", status: "stable", icon: GpsFixedOutlined },
  { title: "Recovery Time", value: "12.5d", change: "-2.1d", status: "improving", icon: AccessTimeOutlined },
];

const predictiveData = [
  { date: "2025-08", predicted: 165000, confidence: [145000, 185000] },
  { date: "2025-09", predicted: 152000, confidence: [128000, 176000] },
  { date: "2025-10", predicted: 141000, confidence: [115000, 167000] },
  { date: "2025-11", predicted: 134000, confidence: [108000, 160000] },
  { date: "2025-12", predicted: 129000, confidence: [102000, 156000] },
];

export function StatisticsPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1year");
  const [selectedMetric, setSelectedMetric] = useState("cases");

  const timeframes = [
    { value: "1month", label: "Last Month" },
    { value: "3months", label: "Last 3 Months" },
    { value: "6months", label: "Last 6 Months" },
    { value: "1year", label: "Last Year" },
    { value: "all", label: "All Time" },
  ];

  const metrics = [
    { value: "cases", label: "Cases" },
    { value: "deaths", label: "Deaths" },
    { value: "tests", label: "Tests" },
    { value: "hospitalizations", label: "Hospitalizations" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Advanced Statistics</h1>
            <p className="text-muted-foreground mt-1">In-depth analysis and predictive insights</p>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-40 border border-border focus:ring-2 focus:ring-ring transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {timeframes.map((timeframe) => (
                  <SelectItem key={timeframe.value} value={timeframe.value}>
                    {timeframe.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <DownloadOutlined className="h-3 w-3 mr-2" />
              Export
            </Button>
          </div>
        </div>
        <div className="flex sm:hidden items-center space-x-2 flex-wrap">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-40 border border-border focus:ring-2 focus:ring-ring transition-all">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {timeframes.map((timeframe) => (
                <SelectItem key={timeframe.value} value={timeframe.value}>
                  {timeframe.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <DownloadOutlined className="h-3 w-3 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {keyMetrics.map((metric) => {
          const Icon = metric.icon;
          const statusColor = 
            metric.status === "improving" ? "text-green-600" :
            metric.status === "worsening" ? "text-red-600" : "text-blue-600";
          
          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <Icon className="h-3 w-3 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={statusColor}>{metric.change}</span> from last period
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="trends" className="space-y-4">
        <div className="overflow-x-auto sm:overflow-x-visible">
          <TabsList className="flex w-max sm:grid sm:w-full sm:grid-cols-5 gap-1 bg-transparent p-0 h-auto">
            <TabsTrigger 
              value="trends" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Historical Trends
            </TabsTrigger>
            <TabsTrigger 
              value="weekly" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Weekly Analysis
            </TabsTrigger>
            <TabsTrigger 
              value="correlations" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Correlations
            </TabsTrigger>
            <TabsTrigger 
              value="risk" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Risk Analysis
            </TabsTrigger>
            <TabsTrigger 
              value="predictions" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Predictions
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="trends" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Historical Trends</h2>
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-40 border border-border focus:ring-2 focus:ring-ring transition-all">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((metric) => (
                  <SelectItem key={metric.value} value={metric.value}>
                    {metric.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>COVID-19 {metrics.find(m => m.value === selectedMetric)?.label} Over Time</CardTitle>
              <CardDescription>Historical data showing pandemic progression</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => [value.toLocaleString(), selectedMetric]} />
                  <Area 
                    type="monotone" 
                    dataKey={selectedMetric} 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.2} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Case Trends</CardTitle>
                <CardDescription>Last 4 weeks case and death statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="cases" fill="#3b82f6" name="Cases" />
                    <Bar dataKey="deaths" fill="#ef4444" name="Deaths" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Indicators</CardTitle>
                <CardDescription>Test positivity rate and reproduction number</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyStats}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="testPositivity" stroke="#f59e0b" name="Test Positivity %" />
                    <Line type="monotone" dataKey="rValue" stroke="#22c55e" name="R-Value" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="correlations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vaccination vs. Cases Correlation</CardTitle>
              <CardDescription>Relationship between vaccination rates and case numbers</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart data={correlationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="vaccination" name="Vaccination Rate %" />
                  <YAxis dataKey="cases" name="Weekly Cases" />
                  <Tooltip />
                  <Scatter dataKey="cases" fill="#3b82f6" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Risk Factor Analysis</CardTitle>
                <CardDescription>Key factors contributing to transmission risk</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={riskFactors}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="factor" />
                    <PolarRadiusAxis />
                    <Radar dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Alerts</CardTitle>
                <CardDescription>Current risk indicators and warnings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <WarningOutlined className="h-4 w-4 text-yellow-600" />
                  <div>
                    <div className="font-medium text-yellow-800">Moderate Risk</div>
                    <div className="text-sm text-yellow-700">Hospital capacity at 78%</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <TrendingDownOutlined className="h-4 w-4 text-green-600" />
                  <div>
                    <div className="font-medium text-green-800">Improving Trend</div>
                    <div className="text-sm text-green-700">R-value below 1.0 for 3 weeks</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <BarChartOutlined className="h-4 w-4 text-blue-600" />
                  <div>
                    <div className="font-medium text-blue-800">Stable Metrics</div>
                    <div className="text-sm text-blue-700">Test positivity rate steady at 6.2%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Predictive Models</CardTitle>
              <CardDescription>Forecasted case numbers for the next 5 months with confidence intervals</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={predictiveData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.3}
                    name="Predicted Cases"
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Model Notes:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Predictions based on current vaccination rates and seasonal patterns</li>
                  <li>• Confidence intervals account for potential new variants</li>
                  <li>• Model accuracy: 85% for 3-month forecasts, 70% for 6-month forecasts</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}