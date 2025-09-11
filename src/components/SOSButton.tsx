import { useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const SOSButton = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/emergency")}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-danger text-danger-foreground shadow-lg flex items-center justify-center hover:bg-danger/90"
      aria-label="Emergency SOS"
    >
      <AlertTriangle className="w-6 h-6" />
    </button>
  );
};

export default SOSButton;


