import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Droplets, 
  Shield, 
  Activity, 
  Users, 
  MapPin, 
  Phone,
  ArrowRight,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Real-time Health Monitoring",
      description: "Track disease outbreaks and health patterns across rural communities"
    },
    {
      icon: <Droplets className="w-6 h-6" />,
      title: "Water Quality Testing",
      description: "AI-powered analysis of water test strips for immediate contamination detection"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Early Warning System",
      description: "Automated alerts and preventive measures for waterborne disease outbreaks"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Geospatial Risk Mapping",
      description: "Interactive maps showing disease risks and affected areas in real-time"
    }
  ];

  const stats = [
    { value: "156", label: "Villages Monitored", trend: "positive" },
    { value: "89", label: "Water Sources Tested", trend: "positive" },
    { value: "78", label: "ASHA Workers Active", trend: "stable" },
    { value: "24/7", label: "Emergency Support", trend: "stable" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-light via-background to-accent py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-6">
            <Badge variant="outline" className="mx-auto">
              <Heart className="w-4 h-4 mr-2" />
              Smart Community Health Initiative
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground">
              Smart Community Health
              <span className="block text-primary">Monitoring System</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced early warning system for water-borne diseases in rural Northeast India. 
              Empowering communities with real-time health monitoring and preventive care.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/login")}
                className="bg-primary hover:bg-primary-dark"
              >
                <Users className="w-5 h-5 mr-2" />
                ASHA Worker Login
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/admin-login")}
              >
                <Shield className="w-5 h-5 mr-2" />
                Health Officials Portal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <div className="flex justify-center">
                  {stat.trend === "positive" && <CheckCircle className="w-4 h-4 text-success" />}
                  {stat.trend === "stable" && <Shield className="w-4 h-4 text-primary" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="outline">System Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Comprehensive Health Monitoring
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technology designed specifically for rural health challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="outline">Access Portals</Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Choose Your Portal
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Field Workers Portal */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Users className="w-6 h-6" />
                  Field Workers Portal
                </CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  For ASHA workers and village health volunteers
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Voice-enabled symptom reporting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Photo-based water quality testing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Real-time health alerts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Multilingual support</span>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => navigate("/login")}
                >
                  Access Field Portal
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            {/* Officials Portal */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="bg-gradient-to-r from-secondary to-accent text-foreground">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Shield className="w-6 h-6" />
                  Officials Dashboard
                </CardTitle>
                <CardDescription>
                  For health officials, government agencies, and NGOs
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Interactive risk mapping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Advanced analytics & reporting</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Outbreak trend analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span>Policy decision support</span>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigate("/admin-login")}
                >
                  Access Dashboard
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-destructive text-destructive-foreground text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <AlertTriangle className="w-6 h-6" />
                Emergency Health Alert
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg">
                For immediate health emergencies or disease outbreak reporting
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="bg-destructive-foreground text-destructive hover:bg-destructive-foreground/90"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Emergency Hotline: 108
                </Button>
                <Button 
                  variant="outline"
                  size="lg" 
                  className="bg-destructive-foreground text-destructive hover:bg-destructive-foreground/90"
                >
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Report Outbreak
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-card border-t">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            <span className="font-semibold">Smart Community Health Monitoring</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Empowering rural communities with advanced health surveillance and early warning systems
          </p>
          <p className="text-xs text-muted-foreground">
            Government of Assam • Ministry of Health • WHO Partnership Initiative
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;