import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Layers, 
  Filter, 
  Download, 
  AlertTriangle,
  Droplets,
  Users,
  Activity
} from "lucide-react";

const RiskMap = () => {
  const [selectedLayer, setSelectedLayer] = useState("risk");
  const [mapView, setMapView] = useState("satellite");

  // Mock data for villages and risk levels
  const villages = [
    { name: "Morigaon", lat: 26.2500, lng: 92.3400, risk: "high", cases: 15, population: 2500 },
    { name: "Nagaon", lat: 26.3467, lng: 92.6833, risk: "medium", cases: 8, population: 1800 },
    { name: "Sivasagar", lat: 26.9889, lng: 94.6378, risk: "low", cases: 2, population: 3200 },
    { name: "Jorhat", lat: 26.7509, lng: 94.2037, risk: "medium", cases: 6, population: 2100 },
    { name: "Golaghat", lat: 26.5200, lng: 93.9600, risk: "high", cases: 12, population: 1900 },
  ];

  const layers = [
    { id: "risk", name: "Disease Risk", icon: <AlertTriangle className="w-4 h-4" />, active: true },
    { id: "water", name: "Water Quality", icon: <Droplets className="w-4 h-4" />, active: false },
    { id: "population", name: "Population Density", icon: <Users className="w-4 h-4" />, active: false },
    { id: "health", name: "Health Facilities", icon: <Activity className="w-4 h-4" />, active: false },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "bg-danger";
      case "medium": return "bg-warning";
      case "low": return "bg-success";
      default: return "bg-secondary";
    }
  };

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case "high": return "danger";
      case "medium": return "warning";
      case "low": return "success";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Risk Mapping</h1>
            <p className="text-muted-foreground">Geospatial visualization of health risks and outbreaks</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Map
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Controls */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="w-5 h-5" />
                Map Layers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {layers.map((layer) => (
                <div 
                  key={layer.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedLayer === layer.id ? 'bg-primary/10 border border-primary/20' : 'hover:bg-muted'
                  }`}
                  onClick={() => setSelectedLayer(layer.id)}
                >
                  {layer.icon}
                  <span className="font-medium">{layer.name}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Map Area */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Interactive Risk Map</CardTitle>
              <CardDescription>Click on villages for detailed information</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Placeholder for map - in real implementation, this would be a Leaflet map */}
              <div className="relative h-96 bg-muted rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-success/20 via-warning/20 to-danger/20" />
                
                {/* Mock village markers */}
                {villages.map((village) => (
                  <div
                    key={village.name}
                    className="absolute w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer transform -translate-x-3 -translate-y-3"
                    style={{
                      left: `${(village.lng - 92) * 100 + 20}%`,
                      top: `${(27 - village.lat) * 100 + 10}%`,
                    }}
                  >
                    <div className={`w-full h-full rounded-full ${getRiskColor(village.risk)}`} />
                  </div>
                ))}

                {/* Map overlay info */}
                <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-lg shadow-md">
                  <p className="text-sm font-medium">Northeast India</p>
                  <p className="text-xs text-muted-foreground">Disease Risk Assessment</p>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-lg shadow-md">
                  <p className="text-xs font-medium mb-2">Risk Level</p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-danger rounded-full" />
                      <span className="text-xs">High Risk</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-warning rounded-full" />
                      <span className="text-xs">Medium Risk</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-success rounded-full" />
                      <span className="text-xs">Low Risk</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Village Details */}
          <Card>
            <CardHeader>
              <CardTitle>Village Data</CardTitle>
              <CardDescription>Risk assessment details</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="list" className="space-y-4">
                <TabsList className="grid w-full grid-cols-1">
                  <TabsTrigger value="list">Village List</TabsTrigger>
                </TabsList>
                <TabsContent value="list" className="space-y-3">
                  {villages.map((village) => (
                    <div key={village.name} className="p-3 border rounded-lg space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium">{village.name}</h4>
                        <Badge variant={getRiskBadgeVariant(village.risk) as any}>
                          {village.risk.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">Cases</p>
                          <p className="font-medium">{village.cases}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Population</p>
                          <p className="font-medium">{village.population.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Risk Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">High Risk Areas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-danger">2</div>
              <p className="text-sm text-muted-foreground">Villages requiring immediate attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Medium Risk Areas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">2</div>
              <p className="text-sm text-muted-foreground">Villages under monitoring</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Low Risk Areas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">1</div>
              <p className="text-sm text-muted-foreground">Villages with stable conditions</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RiskMap;