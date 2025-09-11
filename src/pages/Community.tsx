import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, Bell, CheckCircle, Droplets, Flame, Shield, MapPin, Phone, Thermometer, Waves } from "lucide-react";

const Community = () => {
  const navigate = useNavigate();
  const [language] = useState("en");

  const alerts = [
    { id: 1, disease: "Cholera", area: "Nearby ward", severity: "high", time: "1h ago", message: "Boil water before drinking. Use ORS if diarrhea occurs." },
    { id: 2, disease: "Typhoid", area: "Village center", severity: "medium", time: "5h ago", message: "Use treated water and maintain hygiene." },
  ];

  const waterIndicators = [
    { label: "Safety", status: "green" },
    { label: "Caution", status: "yellow" },
    { label: "Unsafe", status: "red" },
  ];

  const latestQuality = {
    ph: 7.1,
    turbidity: 2.3,
    bacteria: "Low",
  };

  const healthCenters = [
    { name: "Primary Health Center", distanceKm: 2.1, phone: "108", type: "PHC" },
    { name: "Community Clinic", distanceKm: 4.5, phone: "0361-000000", type: "Clinic" },
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high": return <Badge variant="danger">HIGH</Badge>;
      case "medium": return <Badge variant="warning">MEDIUM</Badge>;
      default: return <Badge variant="secondary">LOW</Badge>;
    }
  };

  const getTrafficColor = (status: string) => {
    switch (status) {
      case "green": return "bg-success";
      case "yellow": return "bg-warning";
      case "red": return "bg-danger";
      default: return "bg-secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-6 h-6" />
              Community Dashboard
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Real-time local health updates and safe water guidance
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Real-time Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Real-time Alerts
            </CardTitle>
            <CardDescription>Nearby disease alerts and safety advisories</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((a) => (
              <div key={a.id} className="p-3 border rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-danger" />
                      <span className="font-medium">{a.disease}</span>
                      {getSeverityBadge(a.severity)}
                    </div>
                    <p className="text-sm text-muted-foreground">{a.area} • {a.time}</p>
                  </div>
                  <Button size="sm" variant="outline">Details</Button>
                </div>
                <p className="text-sm mt-2">{a.message}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Safe Water Indicators */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-5 h-5" />
              Safe Water Indicators
            </CardTitle>
            <CardDescription>Traffic-light status for your area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {waterIndicators.map((i) => (
                <div key={i.label} className="text-center p-4 border rounded-lg">
                  <div className={`w-6 h-6 mx-auto rounded-full ${getTrafficColor(i.status)}`} />
                  <p className="mt-2 text-sm font-medium">{i.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Water Quality Reports (simple charts substitute) */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Waves className="w-5 h-5" />
              Water Quality Snapshot
            </CardTitle>
            <CardDescription>Latest pH, turbidity and bacterial status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-2xl font-bold text-primary">{latestQuality.ph}</p>
                <p className="text-sm text-muted-foreground">pH</p>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-2xl font-bold text-primary">{latestQuality.turbidity}</p>
                <p className="text-sm text-muted-foreground">Turbidity (NTU)</p>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-2xl font-bold text-primary">{latestQuality.bacteria}</p>
                <p className="text-sm text-muted-foreground">Bacterial Presence</p>
              </div>
            </div>
            <div className="mt-4">
              <Button variant="outline" onClick={() => navigate("/water-quality")}>View Detailed Report</Button>
            </div>
          </CardContent>
        </Card>

        {/* Preventive Care Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Preventive Care Tips
            </CardTitle>
            <CardDescription>Boiling, ORS use, hygiene practices</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="boiling" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="boiling">Boiling</TabsTrigger>
                <TabsTrigger value="ors">ORS</TabsTrigger>
                <TabsTrigger value="hygiene">Hygiene</TabsTrigger>
              </TabsList>
              <TabsContent value="boiling" className="space-y-2">
                <div className="flex items-start gap-3">
                  <Flame className="w-4 h-4 text-primary mt-1" />
                  <p className="text-sm">Boil water for at least 1 minute. Store in clean, covered containers.</p>
                </div>
              </TabsContent>
              <TabsContent value="ors" className="space-y-2">
                <div className="flex items-start gap-3">
                  <Thermometer className="w-4 h-4 text-primary mt-1" />
                  <p className="text-sm">Mix ORS as per packet. Give small sips frequently to prevent dehydration.</p>
                </div>
              </TabsContent>
              <TabsContent value="hygiene" className="space-y-2">
                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-primary mt-1" />
                  <p className="text-sm">Wash hands with soap after toilet and before eating. Keep food covered.</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Nearby Health Centers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Nearby Health Centers
            </CardTitle>
            <CardDescription>Nearest PHCs and clinics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {healthCenters.map((c) => (
              <div key={c.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.type} • {c.distanceKm} km away</p>
                </div>
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4 mr-2" />
                  {c.phone}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Report Symptoms/Issues */}
        <Button className="w-full" onClick={() => navigate("/health-reporting")}>Report Symptoms / Water Issues</Button>
      </div>
    </div>
  );
};

export default Community;


