import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, CheckCircle, XCircle, AlertTriangle, Droplets } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const WaterQuality = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        analyzeTestStrip();
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeTestStrip = () => {
    setIsAnalyzing(true);
    toast({
      title: "Analyzing Image",
      description: "Processing water test strip...",
    });

    // Simulate AI analysis
    setTimeout(() => {
      const mockResult = {
        ph: 6.8,
        chlorine: 0.5,
        bacteria: "Low",
        overall: "Safe",
        riskLevel: "low",
        recommendations: [
          "Water quality is within safe parameters",
          "Continue regular testing",
          "No immediate action required"
        ]
      };
      
      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
      toast({
        title: "Analysis Complete",
        description: "Water quality results are ready",
      });
    }, 3000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "success";
      case "medium": return "warning";
      case "high": return "danger";
      default: return "secondary";
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case "low": return <CheckCircle className="w-5 h-5" />;
      case "medium": return <AlertTriangle className="w-5 h-5" />;
      case "high": return <XCircle className="w-5 h-5" />;
      default: return <Droplets className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="w-6 h-6" />
              Water Quality Testing
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Upload test strip photo for instant analysis
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Test Strip Analysis</CardTitle>
            <CardDescription>
              Take a clear photo of your water test strip for AI-powered analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedImage ? (
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Camera className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-medium">Upload Test Strip Photo</p>
                  <p className="text-sm text-muted-foreground">
                    Take a photo of your water test strip against a white background
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    Take Photo
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Image
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img
                    src={selectedImage}
                    alt="Test strip"
                    className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                  />
                  {isAnalyzing && (
                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="animate-spin w-8 h-8 border-4 border-white border-t-transparent rounded-full mx-auto mb-2" />
                        <p>Analyzing...</p>
                      </div>
                    </div>
                  )}
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedImage(null);
                    setAnalysisResult(null);
                  }}
                  className="w-full"
                >
                  Upload Different Image
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        {analysisResult && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getRiskIcon(analysisResult.riskLevel)}
                Analysis Results
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{analysisResult.ph}</p>
                  <p className="text-sm text-muted-foreground">pH Level</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{analysisResult.chlorine}</p>
                  <p className="text-sm text-muted-foreground">Chlorine (ppm)</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary">{analysisResult.bacteria}</p>
                  <p className="text-sm text-muted-foreground">Bacteria</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-lg">
                  <p className="text-2xl font-bold">
                    <Badge variant={getRiskColor(analysisResult.riskLevel) as any}>
                      {analysisResult.overall}
                    </Badge>
                  </p>
                  <p className="text-sm text-muted-foreground">Overall</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-medium">Recommendations:</h4>
                {analysisResult.recommendations.map((rec: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5" />
                    <p className="text-sm">{rec}</p>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => {
                  toast({
                    title: "Report Submitted",
                    description: "Water quality data has been recorded",
                  });
                  setTimeout(() => navigate("/alerts"), 1500);
                }}
                className="w-full"
              >
                Submit Water Quality Report
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => navigate("/health-reporting")}>
            ← Health Reporting
          </Button>
          <Button variant="outline" onClick={() => navigate("/alerts")}>
            View Alerts →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WaterQuality;