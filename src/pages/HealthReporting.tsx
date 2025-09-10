import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Send, Thermometer, Droplets, AlertTriangle, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const HealthReporting = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [temperature, setTemperature] = useState("");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const commonSymptoms = [
    "Diarrhea", "Vomiting", "Fever", "Stomach Pain", 
    "Nausea", "Dehydration", "Weakness", "Headache"
  ];

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate voice recording
      toast({
        title: "Recording Started",
        description: "Speak clearly about the symptoms",
      });
      
      // Simulate voice to text after 3 seconds
      setTimeout(() => {
        setVoiceTranscript("Patient has fever and stomach pain since yesterday. Vomiting 3 times.");
        setIsRecording(false);
        toast({
          title: "Recording Complete",
          description: "Voice converted to text successfully",
        });
      }, 3000);
    }
  };

  const addSymptom = (symptom: string) => {
    if (!symptoms.includes(symptom)) {
      setSymptoms(prev => prev ? `${prev}, ${symptom}` : symptom);
    }
  };

  const handleSubmit = () => {
    if (!patientName || !age || (!symptoms && !voiceTranscript)) {
      toast({
        title: "Missing Information",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Report Submitted",
      description: "Health data has been recorded successfully",
    });
    
    // Navigate to water quality page
    setTimeout(() => navigate("/water-quality"), 1500);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="w-6 h-6" />
              Health Reporting
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Report symptoms and health conditions
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Voice Input Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Voice Input</CardTitle>
            <CardDescription>
              Tap and speak to record symptoms automatically
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <Button
                size="lg"
                onClick={toggleRecording}
                className={`w-20 h-20 rounded-full ${
                  isRecording 
                    ? "bg-danger hover:bg-danger/90 animate-pulse" 
                    : "bg-primary hover:bg-primary/90"
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-8 h-8" />
                ) : (
                  <Mic className="w-8 h-8" />
                )}
              </Button>
            </div>
            {voiceTranscript && (
              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-sm font-medium text-success mb-1">Voice Transcript:</p>
                <p className="text-sm">{voiceTranscript}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Manual Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Patient Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Patient Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter patient name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Age *</label>
                <Input
                  type="number"
                  placeholder="Enter age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Temperature (°F)</label>
              <Input
                type="number"
                placeholder="e.g., 102.5"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Common Symptoms</label>
              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map((symptom) => (
                  <Badge
                    key={symptom}
                    variant={symptoms.includes(symptom) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => addSymptom(symptom)}
                  >
                    {symptom}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Additional Symptoms</label>
              <Textarea
                placeholder="Describe any other symptoms or details..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button onClick={handleSubmit} className="w-full" size="lg">
          <Send className="w-4 h-4 mr-2" />
          Submit Health Report
        </Button>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={() => navigate("/alerts")}>
            View Alerts
          </Button>
          <Button variant="outline" onClick={() => navigate("/water-quality")}>
            Water Quality →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HealthReporting;