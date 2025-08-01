import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SecurityOutlined from '@mui/icons-material/SecurityOutlined';
import VaccinesOutlined from '@mui/icons-material/VaccinesOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import EmojiEventsOutlined from '@mui/icons-material/EmojiEventsOutlined';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';

const globalVaccineStats = [
  { title: "Total Doses Administered", value: "13.4B", change: "+0.5%", icon: VaccinesOutlined },
  { title: "People Fully Vaccinated", value: "5.55B", change: "+0.3%", icon: SecurityOutlined },
  { title: "Booster Shots Given", value: "3.2B", change: "+1.2%", icon: TrendingUpOutlined },
  { title: "Countries with Vaccines", value: "195", change: "100%", icon: GroupOutlined },
];

const vaccineByType = [
  { name: "Pfizer-BioNTech", doses: 2800, percentage: 35, color: "#3b82f6" },
  { name: "Moderna", doses: 1600, percentage: 20, color: "#22c55e" },
  { name: "AstraZeneca", doses: 1200, percentage: 15, color: "#f59e0b" },
  { name: "Johnson & Johnson", doses: 800, percentage: 10, color: "#ef4444" },
  { name: "Sinovac", doses: 1000, percentage: 12.5, color: "#8b5cf6" },
  { name: "Others", doses: 600, percentage: 7.5, color: "#6b7280" },
];

const vaccinationProgress = [
  { month: "Jan", firstDose: 45, secondDose: 32, booster: 15 },
  { month: "Feb", firstDose: 52, secondDose: 42, booster: 25 },
  { month: "Mar", firstDose: 58, secondDose: 48, booster: 32 },
  { month: "Apr", firstDose: 63, secondDose: 55, booster: 40 },
  { month: "May", firstDose: 67, secondDose: 61, booster: 45 },
  { month: "Jun", firstDose: 70, secondDose: 65, booster: 50 },
];

const vaccineEffectiveness = [
  { variant: "Original", pfizer: 95, moderna: 94, astrazeneca: 70, jj: 72 },
  { variant: "Alpha", pfizer: 93, moderna: 92, astrazeneca: 74, jj: 68 },
  { variant: "Delta", pfizer: 88, moderna: 86, astrazeneca: 67, jj: 60 },
  { variant: "Omicron", pfizer: 70, moderna: 68, astrazeneca: 45, jj: 35 },
];

const countryVaccination = [
  { country: "UAE", flag: "🇦🇪", rate: 99.5, population: "9.9M" },
  { country: "Portugal", flag: "🇵🇹", rate: 95.8, population: "10.3M" },
  { country: "China", flag: "🇨🇳", rate: 92.1, population: "1.4B" },
  { country: "Chile", flag: "🇨🇱", rate: 91.7, population: "19.1M" },
  { country: "Singapore", flag: "🇸🇬", rate: 91.1, population: "5.9M" },
  { country: "Spain", flag: "🇪🇸", rate: 87.8, population: "47.4M" },
  { country: "South Korea", flag: "🇰🇷", rate: 87.5, population: "51.8M" },
  { country: "Italy", flag: "🇮🇹", rate: 84.2, population: "59.6M" },
];

const ageGroupVaccination = [
  { ageGroup: "80+", vaccinated: 98, unvaccinated: 2 },
  { ageGroup: "70-79", vaccinated: 95, unvaccinated: 5 },
  { ageGroup: "60-69", vaccinated: 88, unvaccinated: 12 },
  { ageGroup: "50-59", vaccinated: 82, unvaccinated: 18 },
  { ageGroup: "40-49", vaccinated: 75, unvaccinated: 25 },
  { ageGroup: "30-39", vaccinated: 68, unvaccinated: 32 },
  { ageGroup: "18-29", vaccinated: 62, unvaccinated: 38 },
  { ageGroup: "12-17", vaccinated: 71, unvaccinated: 29 },
];

export function VaccinesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Vaccines</h1>
            <p className="text-muted-foreground mt-1">Global COVID-19 vaccination progress and statistics</p>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <Badge variant="secondary">
              <TrendingUpOutlined className="h-2.5 w-2.5 mr-1" />
              68.2% global coverage
            </Badge>
            <Badge variant="outline">
              <CalendarTodayOutlined className="h-2.5 w-2.5 mr-1" />
              Updated daily
            </Badge>
          </div>
        </div>
        <div className="flex sm:hidden items-center space-x-2 flex-wrap">
          <Badge variant="secondary" className="w-fit">
            <TrendingUpOutlined className="h-2.5 w-2.5 mr-1" />
            68.2% global coverage
          </Badge>
          <Badge variant="outline" className="w-fit">
            <CalendarTodayOutlined className="h-2.5 w-2.5 mr-1" />
            Updated daily
          </Badge>
        </div>
      </div>

      {/* Global Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {globalVaccineStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-3 w-3 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">{stat.change}</span> from last week
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <div className="overflow-x-auto sm:overflow-x-visible">
          <TabsList className="flex w-max sm:grid sm:w-full sm:grid-cols-5 gap-1 bg-transparent p-0 h-auto">
            <TabsTrigger 
              value="overview" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="progress" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Progress
            </TabsTrigger>
            <TabsTrigger 
              value="effectiveness" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Effectiveness
            </TabsTrigger>
            <TabsTrigger 
              value="countries" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Countries
            </TabsTrigger>
            <TabsTrigger 
              value="demographics" 
              className="whitespace-nowrap bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none border-0 border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 px-4"
            >
              Demographics
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Vaccine Distribution by Type</CardTitle>
                <CardDescription>Global distribution of vaccine doses by manufacturer</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="flex justify-center">
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={vaccineByType}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          innerRadius={40}
                          dataKey="percentage"
                          label={false}
                        >
                          {vaccineByType.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value, name) => [`${value}%`, name]}
                          labelFormatter={(label) => `${label}`}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-col justify-center space-y-3">
                    {vaccineByType.map((entry, index) => (
                      <div key={entry.name} className="flex items-center space-x-3">
                        <div 
                          className="w-3 h-3 rounded-sm flex-shrink-0" 
                          style={{ backgroundColor: entry.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{entry.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {entry.doses}M doses ({entry.percentage}%)
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Vaccination Progress</CardTitle>
                <CardDescription>Population vaccination rates by month</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={vaccinationProgress}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="firstDose" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="secondDose" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="booster" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vaccinationProgress.map((month) => (
              <Card key={month.month}>
                <CardHeader>
                  <CardTitle className="text-lg">{month.month} 2025</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>First Dose</span>
                      <span>{month.firstDose}%</span>
                    </div>
                    <Progress value={month.firstDose} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Second Dose</span>
                      <span>{month.secondDose}%</span>
                    </div>
                    <Progress value={month.secondDose} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Booster Shot</span>
                      <span>{month.booster}%</span>
                    </div>
                    <Progress value={month.booster} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="effectiveness" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vaccine Effectiveness by Variant</CardTitle>
              <CardDescription>Protection efficacy against different COVID-19 variants</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={vaccineEffectiveness}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="variant" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="pfizer" fill="#3b82f6" name="Pfizer-BioNTech" />
                  <Bar dataKey="moderna" fill="#22c55e" name="Moderna" />
                  <Bar dataKey="astrazeneca" fill="#f59e0b" name="AstraZeneca" />
                  <Bar dataKey="jj" fill="#ef4444" name="Johnson & Johnson" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="countries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Vaccinated Countries</CardTitle>
              <CardDescription>Countries with highest vaccination rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {countryVaccination.map((country, index) => (
                  <div key={country.country} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="text-xl">{country.flag}</span>
                      <div>
                        <div className="font-medium">{country.country}</div>
                        <div className="text-sm text-muted-foreground">Population: {country.population}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{country.rate}%</div>
                      <div className="flex items-center space-x-2">
                        <Progress value={country.rate} className="w-20 h-2" />
                        {country.rate > 90 && <EmojiEventsOutlined className="h-3 w-3 text-yellow-500" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vaccination by Age Group</CardTitle>
              <CardDescription>Vaccination coverage across different age demographics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={ageGroupVaccination} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="ageGroup" type="category" />
                  <Tooltip />
                  <Bar dataKey="vaccinated" fill="#22c55e" name="Vaccinated %" />
                  <Bar dataKey="unvaccinated" fill="#ef4444" name="Unvaccinated %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}