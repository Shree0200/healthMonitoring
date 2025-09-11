import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Shield } from "lucide-react";
import { useState } from "react";

const Emergency = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openNearestInMaps = async () => {
    setError(null);
    setLoading(true);
    try {
      const getPosition = () => new Promise<GeolocationPosition>((resolve, reject) => {
        if (!navigator.geolocation) reject(new Error("Geolocation not supported"));
        navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 10000 });
      });
      const pos = await getPosition();
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
      const res = await fetch(`${base}/api/centers/nearest?lat=${lat}&lng=${lng}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to find nearest center");
      const data = await res.json();
      const center = data.center;
      if (!center || center.lat === null || center.lng === null) throw new Error("No center with coordinates");
      const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${center.lat},${center.lng}&travelmode=driving`;
      window.open(mapsUrl, "_blank");
    } catch (e: any) {
      // Fallback: open maps search near current location
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          if (!navigator.geolocation) reject(new Error("Geolocation not supported"));
          navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 8000 });
        });
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const mapsSearch = `https://www.google.com/maps/search/Health+Center/@${lat},${lng},14z`;
        window.open(mapsSearch, "_blank");
        setError("Could not reach server, opened nearby search instead.");
      } catch {
        setError(e?.message || "Unable to get directions");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="bg-danger text-danger-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5" /> Emergency Help</CardTitle>
            <CardDescription className="text-danger-foreground/80">Immediate assistance and contacts</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>24/7 Helpline</CardTitle>
            <CardDescription>Call for ambulance or medical emergencies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full">
              <Phone className="w-4 h-4 mr-2" /> Call 108
            </Button>
            <Button variant="outline" className="w-full">
              <Phone className="w-4 h-4 mr-2" /> Local PHC: 0361-000000
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Nearest Health Center</CardTitle>
            <CardDescription>Directions to the closest facility</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Find nearest health center from your location
            </div>
            <Button variant="outline" onClick={openNearestInMaps} disabled={loading}>
              {loading ? "Locating..." : "Open in Maps"}
            </Button>
            {error && <p className="text-sm text-danger mt-1">{error}</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Emergency;


