import { useState } from "react";
import { fetchWithAuth } from "../lib/api.ts";
import { useAuth } from "../components/AuthContext.tsx";
import { Play, CheckCircle2, Loader2, Wind, HeartPulse, Focus } from "lucide-react";

const activities = [
  { id: "box-breathing", type: "breathing", title: "Box Breathing", duration: 2, icon: Wind, color: "bg-[#708D81]/10 text-[#708D81]", desc: "4s inhale, 4s hold, 4s exhale, 4s hold" },
  { id: "grounding", type: "grounding", title: "5-4-3-2-1 Grounding", duration: 3, icon: Focus, color: "bg-[#E67E22]/10 text-[#E67E22]", desc: "Connect with your senses to stop spiraling" },
  { id: "body-scan", type: "meditation", title: "Quick Body Scan", duration: 5, icon: HeartPulse, color: "bg-[#4A4A4A]/10 text-[#4A4A4A]", desc: "Release physical tension from head to toe" },
];

export default function Wellness() {
  const { refreshProfile } = useAuth();
  const [activeActivity, setActiveActivity] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);

  const startActivity = (activity: any) => {
    setActiveActivity(activity);
    setIsPlaying(true);
    setCompleted(false);
    
    // Simulate activity duration for demo purposes (using a short timer instead of full minutes)
    setTimeout(() => {
      completeActivity(activity);
    }, 3000); // 3 seconds demo
  };

  const completeActivity = async (activity: any) => {
    setIsPlaying(false);
    setLoading(true);
    try {
      await fetchWithAuth("/api/activity", {
        method: "POST",
        body: JSON.stringify({ type: activity.type, title: activity.title, durationMinutes: activity.duration })
      });
      setCompleted(true);
      refreshProfile();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (activeActivity) {
    if (completed) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6 bg-[#FDFCF9]">
          <div className="w-24 h-24 bg-[#708D81]/10 text-[#708D81] rounded-full flex items-center justify-center mb-8 border border-[#708D81]/20">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-serif italic text-[#1D1D1D] mb-4 text-center">Great job.</h2>
          <p className="text-[#8E9299] mb-10 text-center max-w-sm text-lg">
            You took {activeActivity.duration} minutes for yourself today. You earned <span className="font-bold text-[#708D81]">10 Calm Points</span>.
          </p>
          <button onClick={() => setActiveActivity(null)} className="bg-[#2D3436] text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-colors">
            Return to Wellness
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6 bg-[#2D3436] text-[#FDFCF9]">
        <div className="w-48 h-48 rounded-full border-4 border-[#4A4A4A] flex items-center justify-center mb-12 relative">
          <div className="absolute inset-0 border-4 border-[#708D81] rounded-full animate-[ping_4s_ease-in-out_infinite] opacity-30"></div>
          <activeActivity.icon className="w-16 h-16 text-[#708D81]" />
        </div>
        <h2 className="text-4xl font-serif italic mb-4">{activeActivity.title}</h2>
        <p className="text-[#A0A090] mb-12 text-lg">{isPlaying ? "Follow the pattern..." : "Finishing up..."}</p>
        
        {loading && <Loader2 className="w-8 h-8 animate-spin text-[#708D81]" />}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 pt-12 md:pt-16">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-serif italic text-[#1D1D1D] mb-2">Quick Calm</h1>
        <p className="text-[#8E9299] text-lg">Take a moment to reset.</p>
      </header>

      <div className="grid gap-6">
        {activities.map(a => (
          <div key={a.id} className="bg-white p-6 md:p-8 rounded-[32px] border border-[#E0E0D5] flex items-center gap-6 group hover:border-[#708D81] transition-colors cursor-pointer shadow-sm">
            <div className={`w-20 h-20 rounded-[24px] flex items-center justify-center ${a.color} border border-current/10`}>
              <a.icon className="w-10 h-10" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-[#2D3436] mb-1">{a.title}</h3>
              <p className="text-[#8E9299]">{a.desc}</p>
            </div>
            <div className="flex flex-col items-center justify-center min-w-[80px]">
              <span className="text-[10px] font-bold text-[#A0A090] uppercase tracking-widest mb-3">{a.duration} MIN</span>
              <button className="w-12 h-12 bg-[#FAF9F6] border border-[#E0E0D5] rounded-full flex items-center justify-center text-[#4A4A4A] group-hover:bg-[#708D81] group-hover:text-white group-hover:border-[#708D81] transition-colors">
                <Play className="w-5 h-5 ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
