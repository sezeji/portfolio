import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import MoreHorizOutlined from '@mui/icons-material/MoreHorizOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlined from '@mui/icons-material/TrendingDownOutlined';
import CalendarTodayOutlined from '@mui/icons-material/CalendarTodayOutlined';
import FilterListOutlined from '@mui/icons-material/FilterListOutlined';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

const countryData = [
  {
    country: "United States",
    flag: "🇺🇸",
    totalCases: "103,436,829",
    newCases: "+2,451",
    totalDeaths: "1,127,152",
    newDeaths: "+15",
    recovered: "101,809,677",
    active: "500,000",
    vaccinationRate: "78.2%",
    trend: "down",
    riskLevel: "Medium"
  },
  {
    country: "China",
    flag: "🇨🇳",
    totalCases: "99,311,378",
    newCases: "+1,203",
    totalDeaths: "121,954",
    newDeaths: "+3",
    recovered: "99,089,424",
    active: "100,000",
    vaccinationRate: "92.1%",
    trend: "stable",
    riskLevel: "Low"
  },
  {
    country: "India",
    flag: "🇮🇳",
    totalCases: "44,690,738",
    newCases: "+3,247",
    totalDeaths: "530,779",
    newDeaths: "+12",
    recovered: "44,059,959",
    active: "100,000",
    vaccinationRate: "74.8%",
    trend: "up",
    riskLevel: "Medium"
  },
  {
    country: "France",
    flag: "🇫🇷",
    totalCases: "38,536,448",
    newCases: "+891",
    totalDeaths: "174,191",
    newDeaths: "+4",
    recovered: "38,262,257",
    active: "100,000",
    vaccinationRate: "81.5%",
    trend: "down",
    riskLevel: "Low"
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    totalCases: "38,307,720",
    newCases: "+1,456",
    totalDeaths: "174,979",
    newDeaths: "+8",
    recovered: "37,932,741",
    active: "200,000",
    vaccinationRate: "76.9%",
    trend: "stable",
    riskLevel: "Low"
  },
  {
    country: "Brazil",
    flag: "🇧🇷",
    totalCases: "37,519,960",
    newCases: "+2,183",
    totalDeaths: "704,659",
    newDeaths: "+18",
    recovered: "36,615,301",
    active: "200,000",
    vaccinationRate: "85.2%",
    trend: "up",
    riskLevel: "High"
  }
];

function getRiskVariant(risk: string) {
  switch (risk) {
    case "Low":
      return "default";
    case "Medium":
      return "secondary";
    case "High":
      return "destructive";
    default:
      return "secondary";
  }
}

function getTrendIcon(trend: string) {
  switch (trend) {
    case "up":
      return <TrendingUpOutlined className="h-2.5 w-2.5 text-red-500" />;
    case "down":
      return <TrendingDownOutlined className="h-2.5 w-2.5 text-green-500" />;
    case "stable":
      return <div className="w-2.5 h-2.5 bg-gray-400 rounded-full" />;
    default:
      return null;
  }
}

function CountryCard({ country }: { country: typeof countryData[0] }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{country.flag}</span>
          <div>
            <h3 className="font-semibold">{country.country}</h3>
            <p className="text-xs text-muted-foreground">Active: {country.active}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={getRiskVariant(country.riskLevel)} className="text-xs">
            {country.riskLevel}
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizOutlined className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <VisibilityOutlined className="mr-2 h-3 w-3" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <TrendingUpOutlined className="mr-2 h-3 w-3" />
                View Trends
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarTodayOutlined className="mr-2 h-3 w-3" />
                Historical Data
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground text-xs">Total Cases</p>
          <p className="font-semibold">{country.totalCases}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">New Cases</p>
          <div className="flex items-center space-x-1">
            <span className="font-semibold">{country.newCases}</span>
            {getTrendIcon(country.trend)}
          </div>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">Deaths</p>
          <div>
            <p className="font-semibold">{country.totalDeaths}</p>
            <p className="text-xs text-muted-foreground">{country.newDeaths}</p>
          </div>
        </div>
        <div>
          <p className="text-muted-foreground text-xs">Recovered</p>
          <p className="font-semibold text-green-600">{country.recovered}</p>
        </div>
      </div>

      <Separator className="my-3" />

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-muted-foreground">Vaccination:</span>
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2 w-12">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: country.vaccinationRate }}
              />
            </div>
            <span className="text-xs font-medium">{country.vaccinationRate}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {getTrendIcon(country.trend)}
          <span className="text-xs capitalize text-muted-foreground">{country.trend}</span>
        </div>
      </div>
    </Card>
  );
}

export function EntriesTable() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">Country Statistics</h2>
          <p className="text-muted-foreground">COVID-19 data by country and region</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <FilterListOutlined className="h-3 w-3 mr-2" />
            <span className="hidden sm:inline">Filter</span>
          </Button>
          <Button variant="outline" size="sm">
            <CalendarTodayOutlined className="h-3 w-3 mr-2" />
            <span className="hidden sm:inline">Date Range</span>
            <span className="sm:hidden">Date</span>
          </Button>
        </div>
      </div>

      {/* Mobile Card Layout */}
      <div className="block lg:hidden">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {countryData.length} countries • Last updated 2 hours ago
            </p>
          </div>
          <div className="space-y-3">
            {countryData.map((country) => (
              <CountryCard key={country.country} country={country} />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Table Layout */}
      <div className="hidden lg:block">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Global Country Data</CardTitle>
            <CardDescription>
              {countryData.length} countries • Last updated 2 hours ago
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="w-full">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Country</TableHead>
                    <TableHead>Total Cases</TableHead>
                    <TableHead>New Cases</TableHead>
                    <TableHead>Deaths</TableHead>
                    <TableHead>Recovered</TableHead>
                    <TableHead>Vaccination</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Trend</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {countryData.map((country) => (
                    <TableRow key={country.country}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{country.flag}</span>
                          <div>
                            <div className="font-medium">{country.country}</div>
                            <div className="text-xs text-muted-foreground">Active: {country.active}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{country.totalCases}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <span className="text-sm">{country.newCases}</span>
                          {getTrendIcon(country.trend)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{country.totalDeaths}</div>
                          <div className="text-xs text-muted-foreground">{country.newDeaths}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-green-600">{country.recovered}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: country.vaccinationRate }}
                            />
                          </div>
                          <span className="text-xs font-medium">{country.vaccinationRate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getRiskVariant(country.riskLevel)}>
                          {country.riskLevel}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          {getTrendIcon(country.trend)}
                          <span className="text-xs capitalize">{country.trend}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizOutlined className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <VisibilityOutlined className="mr-2 h-3 w-3" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <TrendingUpOutlined className="mr-2 h-3 w-3" />
                              View Trends
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <CalendarTodayOutlined className="mr-2 h-3 w-3" />
                              Historical Data
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}