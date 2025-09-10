import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Users, 
  AlertTriangle, 
  Droplets, 
  TrendingUp, 
  MapPin,
  Phone,
  FileText,
  Bell
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Active Cases",
      value: "247",
      change: "+12%",
      changeType: "increase",
      icon: <Activity className="w-6 h-6" />,
      color: "danger"
    },
    {
      title: "Villages Monitored",
      value: "156",
      change: "+5",
      changeType: "increase",
      icon: <MapPin className="w-6 h-6" />,
      color: "primary"
    },
    {
      title: "Water Sources Tested",
      value: "89",
      change: "+23%",
      changeType: "increase",
      icon: <Droplets className="w-6 h-6" />,
      color: "success"
    },
    {
      title: "ASHA Workers Active",
      value: "78",
      change: "92%",
      changeType: "stable",
      icon: <Users className="w-6 h-6" />,
      color: "primary"
    }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: "outbreak",
      title: "Cholera outbreak detected",
      location: "Morigaon District",
      severity: "high",
      time: "2 hours ago"
    },
    {
      id: 2,
      type: "water",
      title: "Water contamination reported",
      location: "Nagaon Village",
      severity: "medium",
      time: "4 hours ago"
    },
    {
      id: 3,
      type: "case",
      title: "Unusual symptom pattern",
      location: "Sivasagar Area",
      severity: "medium",
      time: "6 hours ago"
    }
  ];

  const quickActions = [
    {
      title: "Risk Map",
      description: "View geospatial disease patterns",
      icon: <MapPin className="w-5 h-5" />,
      action: () => navigate("/risk-map"),
      color: "primary"
    },
    {
      title: "Analytics",
      description: "Disease trends and insights",
      icon: <TrendingUp className="w-5 h-5" />,
      action: () => navigate("/analytics"),
      color: "success"
    },
    {
      title: "Reports",
      description: "Generate official reports",
      icon: <FileText className="w-5 h-5" />,
      action: () => navigate("/reports"),
      color: "secondary"
    },
    {
      title: "Emergency Alert",
      description: "Send mass health alerts",
      icon: <Bell className="w-5 h-5" />,
      action: () => {},
      color: "danger"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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
            <h1 className="text-3xl font-bold text-foreground">Health Monitoring Dashboard</h1>
            <p className="text-muted-foreground">Real-time health surveillance for Northeast India</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Phone className="w-4 h-4 mr-2" />
              Emergency Hotline
            </Button>
            <Button>
              <Bell className="w-4 h-4 mr-2" />
              Send Alert
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`p-2 rounded-full bg-${stat.color}/10`}>
                  {stat.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={`${stat.changeType === 'increase' ? 'text-success' : 'text-muted-foreground'}`}>
                    {stat.change}
                  </span>
                  {" "}from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Alerts */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Recent Alerts
              </CardTitle>
              <CardDescription>Latest health alerts and incidents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={getSeverityColor(alert.severity) as any}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <h4 className="font-medium">{alert.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {alert.location} • {alert.time}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common dashboard tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-start h-auto p-4"
                  onClick={action.action}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full bg-${action.color}/10`}>
                      {action.icon}
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{action.title}</p>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>Real-time monitoring system health</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-success rounded-full" />
                <div>
                  <p className="font-medium">Data Collection</p>
                  <p className="text-sm text-muted-foreground">All systems operational</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-success rounded-full" />
                <div>
                  <p className="font-medium">Alert System</p>
                  <p className="text-sm text-muted-foreground">Broadcasting normally</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-warning rounded-full" />
                <div>
                  <p className="font-medium">Mobile Network</p>
                  <p className="text-sm text-muted-foreground">Some connectivity issues</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;