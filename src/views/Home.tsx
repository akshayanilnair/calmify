import { useAuth } from "../components/AuthContext.tsx";
import { Link } from "react-router-dom";
import { SmilePlus, Heart, MessageCircle } from "lucide-react";

export default function Home() {
  const { profile } = useAuth();
  const firstName = profile?.name?.split(" ")[0] || "there";

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10 pt-12 md:pt-16">
      <header className="flex flex-col md:flex-row md:items-start justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif italic text-[#1D1D1D] mb-2">Good morning, {firstName}.</h1>
          <p className="text-[#8E9299] text-lg">One small step is all it takes today.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-xs uppercase tracking-widest font-bold text-[#A0A090]">Daily Streak</p>
            <p className="text-lg font-mono text-[#E67E22] font-bold">🔥 {profile?.streak || 0} Days</p>
          </div>
          <div className="w-12 h-12 bg-[#F4EBD9] rounded-full border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
             {profile?.photoUrl ? <img src={profile.photoUrl} alt="Profile" className="w-full h-full object-cover" /> : <span className="text-[#E67E22] font-serif font-bold">{firstName[0]}</span>}
          </div>
        </div>
      </header>

      <section className="bg-[#708D81] rounded-[32px] p-8 md:p-10 text-white relative overflow-hidden mb-8 shadow-xl shadow-[#708D81]/20">
        <div className="relative z-10 flex flex-col items-start">
          <span className="bg-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-white/30">Daily Recommendation</span>
          <h2 className="text-3xl md:text-4xl mt-6 max-w-lg font-medium leading-tight">Ready to start your day? Let's take a <span className="italic opacity-90">2-minute reset.</span></h2>
          <Link to="/wellness" className="mt-8 bg-white text-[#708D81] px-8 py-3 rounded-full font-bold hover:shadow-lg transition-shadow inline-block">
            Start Breathing Exercise
          </Link>
        </div>
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute right-12 bottom-12 w-32 h-32 border-2 border-white/20 rounded-full"></div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/mood" className="bg-white rounded-[24px] p-6 border border-[#E0E0D5] flex flex-col hover:border-[#708D81] transition-colors group">
          <h3 className="text-sm uppercase tracking-widest font-bold text-[#A0A090] mb-4">Daily Check-In</h3>
          <div className="flex-1 flex flex-col items-center justify-center py-6">
             <div className="w-16 h-16 bg-[#FDFCF9] rounded-full border border-[#E0E0D5] flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                <SmilePlus className="w-8 h-8 text-[#708D81]" />
             </div>
             <p className="text-[#2D3436] font-medium text-lg">Log your mood</p>
             <p className="text-[#8E9299] text-sm mt-1">Get a personalized insight</p>
          </div>
        </Link>
        
        <div className="bg-[#F4F4F9] rounded-[24px] p-6 border border-[#D9D9E3] relative overflow-hidden flex flex-col justify-between">
          <div>
            <h3 className="text-sm uppercase tracking-widest font-bold text-[#8E9299] mb-4">Wellness Journey</h3>
            <div className="flex flex-col gap-1">
              <span className="text-xl font-bold text-[#2D3436]">Calm Points</span>
              <p className="text-sm text-[#8E9299]">Level up your mindset</p>
            </div>
          </div>
          <div className="mt-6">
            <div className="text-5xl font-mono font-bold text-[#708D81]">{profile?.calmPoints || 0}</div>
            <p className="text-[11px] font-bold mt-2 text-[#708D81] uppercase tracking-widest">Total Earned</p>
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-6 border border-[#E0E0D5] flex flex-col">
          <h3 className="text-sm uppercase tracking-widest font-bold text-[#A0A090] mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3 flex-1">
            <Link to="/chat" className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#E0E0D5] flex flex-col justify-center items-center text-center gap-2 hover:bg-white hover:border-[#708D81] transition-all">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-500"><MessageCircle className="w-4 h-4" /></div>
              <span className="text-xs font-bold text-[#4A4A4A]">Support</span>
            </Link>
            <Link to="/wellness" className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#E0E0D5] flex flex-col justify-center items-center text-center gap-2 hover:bg-white hover:border-[#708D81] transition-all">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-500"><Heart className="w-4 h-4" /></div>
              <span className="text-xs font-bold text-[#4A4A4A]">Activities</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
