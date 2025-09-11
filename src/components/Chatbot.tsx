import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { Input } from "@/components/ui/input";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<string[]>(["Hello! Describe symptoms. I can suggest care steps."]);

  const send = () => {
    if (!message) return;
    const reply = "For diarrhea: ORS, safe water, and visit PHC if severe.";
    setHistory((h) => [...h, `You: ${message}`, `Bot: ${reply}`]);
    setMessage("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90"
        aria-label="Open Chatbot"
      >
        <MessageSquare className="w-5 h-5" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setOpen(false)}>
          <div className="absolute bottom-20 left-6 w-80 bg-background border rounded-lg shadow-xl p-3" onClick={(e) => e.stopPropagation()}>
            <div className="max-h-64 overflow-y-auto space-y-2 text-sm">
              {history.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type symptoms..." />
              <button onClick={send} className="px-3 py-2 bg-primary text-primary-foreground rounded-md">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;


