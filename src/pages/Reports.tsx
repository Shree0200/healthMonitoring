import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter,
  Eye,
  Share,
  Printer,
  Mail,
  Clock,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const { toast } = useToast();

  const reportTemplates = [
    {
      id: "outbreak",
      title: "Outbreak Analysis Report",
      description: "Comprehensive analysis of disease outbreaks and patterns",
      category: "Health",
      frequency: "Weekly",
      lastGenerated: "2 days ago",
      recipients: ["Ministry of Health", "District Collectors", "WHO"],
      status: "active"
    },
    {
      id: "water-quality",
      title: "Water Quality Assessment",
      description: "Water source testing results and contamination reports",
      category: "Environment",
      frequency: "Monthly", 
      lastGenerated: "1 week ago",
      recipients: ["Water Department", "Local Bodies", "Health Officials"],
      status: "active"
    },
    {
      id: "surveillance",
      title: "Disease Surveillance Summary",
      description: "Real-time monitoring and early warning system status",
      category: "Surveillance",
      frequency: "Daily",
      lastGenerated: "Today",
      recipients: ["Emergency Response Team", "District Hospitals"],
      status: "active"
    },
    {
      id: "intervention",
      title: "Public Health Intervention Report",
      description: "Effectiveness of health interventions and recommendations",
      category: "Intervention",
      frequency: "Quarterly",
      lastGenerated: "2 weeks ago",
      recipients: ["Policy Makers", "NGO Partners", "International Bodies"],
      status: "draft"
    }
  ];

  const recentReports = [
    {
      id: 1,
      title: "June 2024 Outbreak Analysis",
      type: "Outbreak Analysis Report",
      generated: "2024-06-15",
      size: "2.4 MB",
      format: "PDF",
      downloads: 12
    },
    {
      id: 2,
      title: "Water Quality May Assessment",
      type: "Water Quality Assessment", 
      generated: "2024-05-30",
      size: "1.8 MB",
      format: "PDF",
      downloads: 8
    },
    {
      id: 3,
      title: "Daily Surveillance - June 20",
      type: "Disease Surveillance Summary",
      generated: "2024-06-20",
      size: "0.9 MB",
      format: "PDF",
      downloads: 25
    }
  ];

  const handleGenerateReport = (reportId: string) => {
    toast({
      title: "Generating Report",
      description: "Report generation started. You'll be notified when ready.",
    });
    
    // Simulate report generation
    setTimeout(() => {
      toast({
        title: "Report Ready",
        description: "Your report has been generated successfully.",
      });
    }, 3000);
  };

  const handleDownloadReport = (reportId: number) => {
    toast({
      title: "Downloading Report",
      description: "Your download will start shortly.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "success";
      case "draft": return "warning";
      case "archived": return "secondary";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports & Documentation</h1>
            <p className="text-muted-foreground">Generate official reports for government and partner organizations</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter Reports
            </Button>
            <Button>
              <FileText className="w-4 h-4 mr-2" />
              New Report
            </Button>
          </div>
        </div>

        <Tabs defaultValue="templates" className="space-y-6">
          <TabsList>
            <TabsTrigger value="templates">Report Templates</TabsTrigger>
            <TabsTrigger value="recent">Recent Reports</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="templates" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {reportTemplates.map((template) => (
                <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{template.title}</CardTitle>
                        <CardDescription>{template.description}</CardDescription>
                      </div>
                      <Badge variant={getStatusColor(template.status) as any}>
                        {template.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Category</p>
                        <p className="font-medium">{template.category}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Frequency</p>
                        <p className="font-medium">{template.frequency}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Last Generated</p>
                        <p className="font-medium">{template.lastGenerated}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Recipients</p>
                        <p className="font-medium">{template.recipients.length} groups</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Distribution List:</p>
                      <div className="flex flex-wrap gap-1">
                        {template.recipients.map((recipient, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {recipient}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="flex-1" 
                        onClick={() => handleGenerateReport(template.id)}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Generate Report
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recently Generated Reports</CardTitle>
                <CardDescription>Download or share recent reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{report.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {report.type} • {report.generated} • {report.size} • {report.format}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          {report.downloads} downloads
                        </span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDownloadReport(report.id)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scheduled" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>Automated report generation schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-success/10 border border-success/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success" />
                      <div>
                        <p className="font-medium">Daily Surveillance Report</p>
                        <p className="text-sm text-muted-foreground">Next generation: Today 6:00 PM</p>
                      </div>
                    </div>
                    <Badge variant="default">Active</Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-warning" />
                      <div>
                        <p className="font-medium">Weekly Outbreak Analysis</p>
                        <p className="text-sm text-muted-foreground">Next generation: Sunday 8:00 AM</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Pending</Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-medium">Monthly Water Quality Report</p>
                        <p className="text-sm text-muted-foreground">Next generation: July 1st, 2024</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Scheduled</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Generate Section */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Report Generation</CardTitle>
            <CardDescription>Generate custom reports with specific date ranges</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Date</label>
                <Input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">End Date</label>
                <Input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <select className="w-full px-3 py-2 border border-input rounded-md">
                  <option>Disease Outbreak Summary</option>
                  <option>Water Quality Analysis</option>
                  <option>Intervention Effectiveness</option>
                  <option>Population Health Status</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <Button>
                <FileText className="w-4 h-4 mr-2" />
                Generate Custom Report
              </Button>
              <Button variant="outline">
                <Printer className="w-4 h-4 mr-2" />
                Print Preview
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;