import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../lib/api.ts";
import { useAuth } from "../components/AuthContext.tsx";
import { ArrowLeft, Check, Loader2 } from "lucide-react";

export default function Mood() {
  const navigate = useNavigate();
  const { refreshProfile } = useAuth();
  
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState("");
  const [intensity, setIntensity] = useState(3);
  const [emotion, setEmotion] = useState("");
  const [notes, setNotes] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState("");

  const moods = [
    { label: "Great", emoji: "😄", color: "bg-white text-[#2D3436] border-[#E0E0D5] hover:border-[#708D81]" },
    { label: "Good", emoji: "🙂", color: "bg-white text-[#2D3436] border-[#E0E0D5] hover:border-[#708D81]" },
    { label: "Okay", emoji: "😐", color: "bg-white text-[#2D3436] border-[#E0E0D5] hover:border-[#708D81]" },
    { label: "Bad", emoji: "😔", color: "bg-white text-[#2D3436] border-[#E0E0D5] hover:border-[#E67E22]" },
    { label: "Terrible", emoji: "😫", color: "bg-white text-[#2D3436] border-[#E0E0D5] hover:border-[#E67E22]" }
  ];

  const emotions = ["Anxious", "Stressed", "Happy", "Tired", "Lonely", "Excited", "Burnout", "Calm", "Overwhelmed"];

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetchWithAuth("/api/mood", {
        method: "POST",
        body: JSON.stringify({ mood, intensity, emotion, notes }),
      });
      setInsight(response.insight);
      setStep(4); // Insight step
      refreshProfile();
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-10 pt-12 md:pt-16 min-h-[calc(100vh-80px)] flex flex-col bg-[#FDFCF9]">
      <button onClick={() => step > 1 && step < 4 ? setStep(step - 1) : navigate("/")} className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-sm border border-[#E0E0D5] mb-12 hover:bg-[#FAF9F6] transition-colors">
        <ArrowLeft className="w-5 h-5 text-[#4A4A4A]" />
      </button>

      {step === 1 && (
        <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-4xl md:text-5xl font-serif italic text-[#1D1D1D] mb-12 text-center">How are you feeling right now?</h1>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {moods.map((m) => (
              <button
                key={m.label}
                onClick={() => { setMood(m.label); setStep(2); }}
                className={`flex flex-col items-center justify-center p-6 rounded-[24px] border transition-all hover:shadow-md ${m.color}`}
              >
                <span className="text-4xl mb-4">{m.emoji}</span>
                <span className="font-bold text-sm tracking-wide">{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-500">
          <h1 className="text-4xl font-serif italic text-[#1D1D1D] mb-12 text-center">What's making you feel {mood.toLowerCase()}?</h1>
          
          <div className="mb-12">
            <label className="block text-[10px] font-bold text-[#A0A090] mb-6 text-center uppercase tracking-widest">Select an emotion</label>
            <div className="flex flex-wrap justify-center gap-3">
              {emotions.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmotion(e)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${
                    emotion === e ? "bg-[#708D81] text-white shadow-md border border-[#708D81]" : "bg-white border border-[#E0E0D5] text-[#4A4A4A] hover:border-[#708D81]"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <label className="block text-[10px] font-bold text-[#A0A090] mb-6 text-center uppercase tracking-widest">Intensity ({intensity}/5)</label>
            <input 
              type="range" 
              min="1" max="5" 
              value={intensity} 
              onChange={(e) => setIntensity(parseInt(e.target.value))}
              className="w-full h-3 bg-[#E0E0D5] rounded-full appearance-none cursor-pointer accent-[#708D81]"
            />
          </div>

          <button 
            disabled={!emotion}
            onClick={() => setStep(3)}
            className="w-full md:w-auto md:mx-auto bg-[#2D3436] text-white px-10 py-4 rounded-full font-bold disabled:opacity-30 transition-opacity hover:bg-black"
          >
            Continue
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1 flex flex-col justify-center animate-in fade-in slide-in-from-right-4 duration-500">
          <h1 className="text-4xl font-serif italic text-[#1D1D1D] mb-4 text-center">Anything else to add?</h1>
          <p className="text-center text-[#8E9299] mb-10 text-lg">Jot down a quick thought. This acts like a mini-journal.</p>
          
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="I'm feeling this way because..."
            className="w-full bg-white border border-[#E0E0D5] rounded-[24px] p-8 h-48 resize-none focus:outline-none focus:ring-2 focus:ring-[#708D81] focus:border-[#708D81] text-[#2D3436] mb-10 shadow-sm text-lg"
          />

          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-[#708D81] text-white px-8 py-4 rounded-full font-bold disabled:opacity-70 flex items-center justify-center transition-colors hover:bg-[#5C6B64] shadow-sm"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Save Check-in"}
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700">
          <div className="w-20 h-20 bg-[#708D81]/10 text-[#708D81] rounded-full flex items-center justify-center mb-8 border border-[#708D81]/20">
            <Check className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-serif italic text-[#1D1D1D] mb-8 text-center">Check-in Complete</h1>
          
          <div className="bg-white p-10 rounded-[32px] shadow-sm border border-[#E0E0D5] max-w-lg w-full relative">
            <p className="text-xl text-[#2D3436] text-center font-serif leading-relaxed italic">
              "{insight}"
            </p>
          </div>

          <div className="mt-12 w-full max-w-md space-y-4">
             <button onClick={() => navigate("/wellness")} className="w-full bg-[#2D3436] text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-colors shadow-sm">
                Try a quick calm exercise
             </button>
             <button onClick={() => navigate("/")} className="w-full bg-transparent text-[#8E9299] border-2 border-[#E0E0D5] px-8 py-4 rounded-full font-bold hover:border-[#4A4A4A] hover:text-[#4A4A4A] transition-colors">
                Return home
             </button>
          </div>
        </div>
      )}
    </div>
  );
}
