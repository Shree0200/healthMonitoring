import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, AlertTriangle, Shield, Droplets, Activity, Phone, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Alerts = () => {
  const navigate = useNavigate();
  
  const alerts = [
    {
      id: 1,
      type: "outbreak",
      title: "Cholera Alert - High Risk",
      message: "Cholera cases reported in nearby villages. Boil water before drinking. Seek immediate medical help if symptoms occur.",
      timestamp: "2 hours ago",
      priority: "high",
      area: "Morigaon District"
    },
    {
      id: 2,
      type: "water",
      title: "Water Contamination Warning",
      message: "Water sources in your area may be contaminated. Use only boiled or treated water for drinking and cooking.",
      timestamp: "5 hours ago",
      priority: "medium",
      area: "Local Community"
    },
    {
      id: 3,
      type: "prevention",
      title: "Health Advisory",
      message: "Seasonal health precautions: Practice good hygiene, wash hands frequently, and report any symptoms immediately.",
      timestamp: "1 day ago",
      priority: "low",
      area: "Northeast India"
    }
  ];

  const guidelines = [
    {
      category: "Water Safety",
      icon: <Droplets className="w-5 h-5" />,
      items: [
        "Always boil water for at least 1 minute before drinking",
        "Store boiled water in clean, covered containers",
        "Use water purification tablets when boiling is not possible",
        "Avoid ice unless made from safe water"
      ]
    },
    {
      category: "Hygiene Practices",
      icon: <Shield className="w-5 h-5" />,
      items: [
        "Wash hands with soap and clean water frequently",
        "Wash hands before eating and after using toilet",
        "Keep food covered and eat while hot",
        "Dispose of garbage and waste properly"
      ]
    },
    {
      category: "Symptom Monitoring",
      icon: <Activity className="w-5 h-5" />,
      items: [
        "Watch for diarrhea, vomiting, or stomach pain",
        "Monitor body temperature regularly",
        "Seek immediate help for severe dehydration",
        "Report symptoms to health workers promptly"
      ]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "danger";
      case "medium": return "warning";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "outbreak": return <AlertTriangle className="w-5 h-5" />;
      case "water": return <Droplets className="w-5 h-5" />;
      case "prevention": return <Shield className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-6 h-6" />
              Health Alerts & Guidelines
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Stay informed about health risks and prevention measures
            </CardDescription>
          </CardHeader>
        </Card>

        <Tabs defaultValue="alerts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="alerts">Active Alerts</TabsTrigger>
            <TabsTrigger value="guidelines">Prevention Guidelines</TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className="border-l-4 border-l-danger">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(alert.type)}
                      <CardTitle className="text-lg">{alert.title}</CardTitle>
                    </div>
                    <Badge variant={getPriorityColor(alert.priority) as any}>
                      {alert.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <CardDescription>
                    {alert.area} • {alert.timestamp}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground mb-4">{alert.message}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Helpline
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Share Alert
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="guidelines" className="space-y-4">
            {guidelines.map((guideline, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    {guideline.icon}
                    {guideline.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {guideline.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                        <p className="text-sm">{item}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Emergency Contact */}
        <Card className="bg-danger text-danger-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Emergency Helpline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-bold mb-2">24/7 Health Emergency: 108</p>
            <p className="text-sm opacity-90 mb-4">
              Call immediately if you or someone has severe symptoms like persistent vomiting, 
              high fever, or signs of dehydration.
            </p>
            <Button variant="outline" className="bg-danger-foreground text-danger">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => navigate("/water-quality")}>
            ← Water Quality
          </Button>
          <Button variant="outline" onClick={() => navigate("/health-reporting")}>
            Health Reporting →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Alerts;