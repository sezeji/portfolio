import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import SearchOutlined from '@mui/icons-material/SearchOutlined';
import FilterListOutlined from '@mui/icons-material/FilterListOutlined';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlined from '@mui/icons-material/TrendingDownOutlined';
import GroupOutlined from '@mui/icons-material/GroupOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const countriesData = [
  {
    id: 1,
    name: "United States",
    flag: "🇺🇸",
    cases: 103436829,
    deaths: 1127152,
    recovered: 101809677,
    active: 500000,
    population: 331900000,
    region: "North America",
    riskLevel: "Medium",
    vaccinationRate: 78.2,
    trend: "down",
    newCases: 2451
  },
  {
    id: 2,
    name: "China",
    flag: "🇨🇳",
    cases: 99311378,
    deaths: 121954,
    recovered: 99089424,
    active: 100000,
    population: 1439323776,
    region: "Asia",
    riskLevel: "Low",
    vaccinationRate: 92.1,
    trend: "stable",
    newCases: 1203
  },
  {
    id: 3,
    name: "India",
    flag: "🇮🇳",
    cases: 44690738,
    deaths: 530779,
    recovered: 44059959,
    active: 100000,
    population: 1380004385,
    region: "Asia",
    riskLevel: "Medium",
    vaccinationRate: 74.8,
    trend: "up",
    newCases: 3247
  },
  {
    id: 4,
    name: "France",
    flag: "🇫🇷",
    cases: 38536448,
    deaths: 174191,
    recovered: 38262257,
    active: 100000,
    population: 65273511,
    region: "Europe",
    riskLevel: "Low",
    vaccinationRate: 81.5,
    trend: "down",
    newCases: 891
  },
  {
    id: 5,
    name: "Germany",
    flag: "🇩🇪",
    cases: 38307720,
    deaths: 174979,
    recovered: 37932741,
    active: 200000,
    population: 83783942,
    region: "Europe",
    riskLevel: "Low",
    vaccinationRate: 76.9,
    trend: "stable",
    newCases: 1456
  },
  {
    id: 6,
    name: "Brazil",
    flag: "🇧🇷",
    cases: 37519960,
    deaths: 704659,
    recovered: 36615301,
    active: 200000,
    population: 212559417,
    region: "South America",
    riskLevel: "High",
    vaccinationRate: 85.2,
    trend: "up",
    newCases: 2183
  },
  {
    id: 7,
    name: "Japan",
    flag: "🇯🇵",
    cases: 33803572,
    deaths: 74694,
    recovered: 33628878,
    active: 100000,
    population: 126476461,
    region: "Asia",
    riskLevel: "Low",
    vaccinationRate: 82.6,
    trend: "down",
    newCases: 567
  },
  {
    id: 8,
    name: "South Korea",
    flag: "🇰🇷",
    cases: 31441145,
    deaths: 34571,
    recovered: 31306574,
    active: 100000,
    population: 51269185,
    region: "Asia",
    riskLevel: "Low",
    vaccinationRate: 87.5,
    trend: "stable",
    newCases: 234
  }
];

const regionData = [
  { name: "Asia", value: 45, color: "#3b82f6" },
  { name: "Europe", value: 23, color: "#22c55e" },
  { name: "North America", value: 18, color: "#f59e0b" },
  { name: "South America", value: 8, color: "#ef4444" },
  { name: "Africa", value: 4, color: "#8b5cf6" },
  { name: "Oceania", value: 2, color: "#6b7280" }
];

const riskLevelData = [
  { level: "Low", count: 4, color: "#22c55e" },
  { level: "Medium", count: 2, color: "#f59e0b" },
  { level: "High", count: 1, color: "#ef4444" },
  { level: "Critical", count: 0, color: "#dc2626" }
];

function getTrendIcon(trend: string) {
  switch (trend) {
    case "up": return <TrendingUpOutlined className="h-2.5 w-2.5 text-red-500" />;
    case "down": return <TrendingDownOutlined className="h-2.5 w-2.5 text-green-500" />;
    case "stable": return <div className="w-2.5 h-2.5 bg-gray-400 rounded-full" />;
    default: return null;
  }
}

function getRiskBadgeVariant(risk: string) {
  switch (risk) {
    case "Low": return "default";
    case "Medium": return "secondary";
    case "High": return "destructive";
    case "Critical": return "destructive";
    default: return "secondary";
  }
}

export function CountriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedRiskLevel, setSelectedRiskLevel] = useState("all");

  const filteredCountries = countriesData.filter(country => {
    const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === "all" || country.region === selectedRegion;
    const matchesRisk = selectedRiskLevel === "all" || country.riskLevel === selectedRiskLevel;
    return matchesSearch && matchesRegion && matchesRisk;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Countries</h1>
            <p className="text-muted-foreground mt-1">Detailed COVID-19 statistics and analysis by country</p>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <Badge variant="secondary">
              <TrendingDownOutlined className="h-2.5 w-2.5 mr-1" />
              Global cases declining
            </Badge>
            <Badge variant="outline">
              {countriesData.length} countries
            </Badge>
          </div>
        </div>
        <div className="flex sm:hidden items-center space-x-2 flex-wrap">
          <Badge variant="secondary" className="w-fit">
            <TrendingDownOutlined className="h-2.5 w-2.5 mr-1" />
            Global cases declining
          </Badge>
          <Badge variant="outline" className="w-fit">
            {countriesData.length} countries
          </Badge>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 text-muted-foreground" />
            <Input
              placeholder="Search countries..."
              className="pl-10 border border-border focus:ring-2 focus:ring-ring transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Region Filter */}
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full sm:w-48 border border-border focus:ring-2 focus:ring-ring transition-all">
              <SelectValue placeholder="All Regions" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="Asia">Asia</SelectItem>
              <SelectItem value="Europe">Europe</SelectItem>
              <SelectItem value="North America">North America</SelectItem>
              <SelectItem value="South America">South America</SelectItem>
              <SelectItem value="Africa">Africa</SelectItem>
              <SelectItem value="Oceania">Oceania</SelectItem>
            </SelectContent>
          </Select>

          {/* Risk Level Filter */}
          <Select value={selectedRiskLevel} onValueChange={setSelectedRiskLevel}>
            <SelectTrigger className="w-full sm:w-48 border border-border focus:ring-2 focus:ring-ring transition-all">
              <SelectValue placeholder="All Risk Levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="Low">Low Risk</SelectItem>
              <SelectItem value="Medium">Medium Risk</SelectItem>
              <SelectItem value="High">High Risk</SelectItem>
              <SelectItem value="Critical">Critical Risk</SelectItem>
            </SelectContent>
          </Select>

          {/* Filter Button */}
          <Button variant="outline" className="sm:w-auto">
            <FilterListOutlined className="h-3 w-3 mr-2" />
            <span className="hidden sm:inline">More Filters</span>
            <span className="sm:hidden">Filters</span>
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Cases by Region</CardTitle>
            <CardDescription>Distribution of global cases</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={regionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  dataKey="value"
                  label={false}
                >
                  {regionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {regionData.slice(0, 3).map((region) => (
                <div key={region.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: region.color }} />
                    <span>{region.name}</span>
                  </div>
                  <span className="font-medium">{region.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Risk Level Distribution</CardTitle>
            <CardDescription>Countries by risk assessment</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={riskLevelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="level" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Global Statistics</CardTitle>
            <CardDescription>Key metrics summary</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Countries</span>
                <span className="font-semibold">{countriesData.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Average Vaccination</span>
                <span className="font-semibold">81.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Cases Declining</span>
                <span className="font-semibold text-green-600">62.5%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">High Risk Countries</span>
                <span className="font-semibold text-red-600">12.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Countries List */}
      <Card>
        <CardHeader>
          <CardTitle>Country Details</CardTitle>
          <CardDescription>
            {filteredCountries.length} countries match your filters
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredCountries.length === 0 ? (
            <div className="text-center py-12">
              <BarChartOutlined className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No countries match your search criteria</p>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCountries.map((country) => (
                <div
                  key={country.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                    <span className="text-2xl">{country.flag}</span>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold">{country.name}</h3>
                        <Badge variant={getRiskBadgeVariant(country.riskLevel)} className="text-xs">
                          {country.riskLevel}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <LocationOnOutlined className="h-2.5 w-2.5" />
                          <span>{country.region}</span>
                          <GroupOutlined className="h-2.5 w-2.5 ml-2" />
                          <span>{(country.population / 1000000).toFixed(1)}M</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">Cases</p>
                      <p className="font-semibold">{(country.cases / 1000000).toFixed(1)}M</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Deaths</p>
                      <p className="font-semibold">{(country.deaths / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Vaccination</p>
                      <p className="font-semibold">{country.vaccinationRate}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Trend</p>
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(country.trend)}
                        <span className="font-semibold capitalize">{country.trend}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}