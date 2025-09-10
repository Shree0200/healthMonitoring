import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Calendar, 
  Download,
  Activity,
  Droplets,
  Users,
  AlertTriangle
} from "lucide-react";

const Analytics = () => {
  // Mock data for charts
  const outbreakData = [
    { month: "Jan", cases: 45, deaths: 2 },
    { month: "Feb", cases: 52, deaths: 1 },
    { month: "Mar", cases: 38, deaths: 0 },
    { month: "Apr", cases: 67, deaths: 3 },
    { month: "May", cases: 89, deaths: 4 },
    { month: "Jun", cases: 156, deaths: 8 },
  ];

  const diseaseTypes = [
    { name: "Cholera", cases: 89, percentage: 35, trend: "up" },
    { name: "Typhoid", cases: 64, percentage: 25, trend: "down" },
    { name: "Hepatitis A", cases: 43, percentage: 17, trend: "up" },
    { name: "Diarrheal Disease", cases: 58, percentage: 23, trend: "stable" },
  ];

  const waterQualityData = [
    { parameter: "pH Level", safe: 78, unsafe: 22, trend: "improving" },
    { parameter: "Bacterial Count", safe: 65, unsafe: 35, trend: "worsening" },
    { parameter: "Chlorine Level", safe: 82, unsafe: 18, trend: "stable" },
    { parameter: "Turbidity", safe: 71, unsafe: 29, trend: "improving" },
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-danger" />;
      case "down": return <TrendingDown className="w-4 h-4 text-success" />;
      default: return <BarChart3 className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "improving": return "text-success";
      case "worsening": return "text-danger";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Health Analytics</h1>
            <p className="text-muted-foreground">Disease trends, patterns, and water quality insights</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
              <Activity className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">254</div>
              <div className="flex items-center text-xs">
                <TrendingUp className="w-3 h-3 text-danger mr-1" />
                <span className="text-danger">+12.5%</span>
                <span className="text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mortality Rate</CardTitle>
              <AlertTriangle className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3.2%</div>
              <div className="flex items-center text-xs">
                <TrendingDown className="w-3 h-3 text-success mr-1" />
                <span className="text-success">-0.8%</span>
                <span className="text-muted-foreground ml-1">vs last month</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Water Sources</CardTitle>
              <Droplets className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <div className="flex items-center text-xs">
                <span className="text-success">76% safe</span>
                <span className="text-muted-foreground ml-1">water quality</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Population at Risk</CardTitle>
              <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12.4K</div>
              <div className="flex items-center text-xs">
                <span className="text-warning">High risk areas</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="outbreak" className="space-y-6">
          <TabsList>
            <TabsTrigger value="outbreak">Outbreak Trends</TabsTrigger>
            <TabsTrigger value="diseases">Disease Types</TabsTrigger>
            <TabsTrigger value="water">Water Quality</TabsTrigger>
            <TabsTrigger value="demographics">Demographics</TabsTrigger>
          </TabsList>

          <TabsContent value="outbreak" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Case Trends</CardTitle>
                  <CardDescription>Disease cases and fatalities over time</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Mock chart area */}
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center relative">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Interactive chart would display here</p>
                    </div>
                    
                    {/* Mock data visualization */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex justify-between items-end h-20">
                        {outbreakData.map((data, index) => (
                          <div key={index} className="flex flex-col items-center">
                            <div 
                              className="bg-primary w-8 rounded-t-sm" 
                              style={{ height: `${(data.cases / 160) * 60}px` }}
                            />
                            <span className="text-xs mt-1">{data.month}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Geographic Distribution</CardTitle>
                  <CardDescription>Cases by district and village</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-danger/10 rounded-lg">
                      <div>
                        <p className="font-medium">Morigaon District</p>
                        <p className="text-sm text-muted-foreground">15 villages affected</p>
                      </div>
                      <Badge variant="destructive">89 cases</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-warning/10 rounded-lg">
                      <div>
                        <p className="font-medium">Nagaon District</p>
                        <p className="text-sm text-muted-foreground">8 villages affected</p>
                      </div>
                      <Badge variant="secondary">64 cases</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-success/10 rounded-lg">
                      <div>
                        <p className="font-medium">Sivasagar District</p>
                        <p className="text-sm text-muted-foreground">3 villages affected</p>
                      </div>
                      <Badge variant="default">12 cases</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="diseases" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Disease Breakdown</CardTitle>
                <CardDescription>Distribution of waterborne diseases</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {diseaseTypes.map((disease, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{disease.name}</span>
                          {getTrendIcon(disease.trend)}
                        </div>
                        <div className="text-right">
                          <span className="font-medium">{disease.cases} cases</span>
                          <p className="text-sm text-muted-foreground">{disease.percentage}%</p>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${disease.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="water" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Water Quality Parameters</CardTitle>
                <CardDescription>Safety metrics across monitored water sources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {waterQualityData.map((param, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{param.parameter}</span>
                        <span className={`text-sm ${getTrendColor(param.trend)}`}>
                          {param.trend}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <div 
                          className="bg-success h-4 rounded-l-full" 
                          style={{ width: `${param.safe}%` }}
                        />
                        <div 
                          className="bg-danger h-4 rounded-r-full" 
                          style={{ width: `${param.unsafe}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{param.safe}% Safe</span>
                        <span>{param.unsafe}% Unsafe</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="demographics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Age Distribution</CardTitle>
                  <CardDescription>Cases by age group</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { group: "0-5 years", cases: 78, percentage: 31 },
                      { group: "6-18 years", cases: 64, percentage: 25 },
                      { group: "19-60 years", cases: 89, percentage: 35 },
                      { group: "60+ years", cases: 23, percentage: 9 }
                    ].map((age, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm">{age.group}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${age.percentage * 3}px` }}
                            />
                          </div>
                          <span className="text-sm font-medium w-8">{age.cases}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Gender Distribution</CardTitle>
                  <CardDescription>Cases by gender</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold">254</div>
                      <p className="text-sm text-muted-foreground">Total Cases</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Female</span>
                        <span className="font-medium">142 (56%)</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Male</span>
                        <span className="font-medium">112 (44%)</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Analytics;