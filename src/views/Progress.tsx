import { useEffect, useState } from "react";
import { fetchWithAuth } from "../lib/api.ts";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format, parseISO } from "date-fns";
import { Calendar, Activity, Zap } from "lucide-react";

export default function Progress() {
  const [moods, setMoods] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchWithAuth("/api/mood"),
      fetchWithAuth("/api/activity")
    ]).then(([m, a]) => {
      setMoods(m);
      setActivities(a);
      setLoading(false);
    }).catch(console.error);
  }, []);

  const chartData = moods.map(m => ({
    date: format(parseISO(m.createdAt), "MMM d"),
    intensity: m.intensity,
    mood: m.mood
  })).reverse(); // Oldest first for chart

  if (loading) return <div className="p-10 text-center text-stone-500">Loading progress...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 pt-12 md:pt-16">
      <header className="mb-10">
        <h1 className="text-4xl font-serif text-stone-800 mb-2">Your Journey</h1>
        <p className="text-stone-500">Track your emotional wellness over time.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm flex flex-col justify-between">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold text-stone-800 mb-1">{moods.length}</div>
          <div className="text-sm font-medium text-stone-400 uppercase tracking-wide">Check-ins</div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm flex flex-col justify-between">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
            <Activity className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold text-stone-800 mb-1">{activities.length}</div>
          <div className="text-sm font-medium text-stone-400 uppercase tracking-wide">Activities</div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm flex flex-col justify-between">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mb-4">
            <Zap className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold text-stone-800 mb-1">
            {activities.reduce((acc, curr) => acc + curr.durationMinutes, 0)}
          </div>
          <div className="text-sm font-medium text-stone-400 uppercase tracking-wide">Mindful Minutes</div>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-stone-100 shadow-sm mb-10">
        <h2 className="text-xl font-bold text-stone-800 mb-6">Mood Intensity Trend</h2>
        <div className="h-64 w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#a8a29e', fontSize: 12}} dy={10} />
                <YAxis hide domain={[0, 5]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', color: '#292524' }}
                />
                <Area type="monotone" dataKey="intensity" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIntensity)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
             <div className="h-full flex items-center justify-center text-stone-400">Not enough data to show trend.</div>
          )}
        </div>
      </div>
      
      <div className="bg-emerald-50 rounded-[2rem] p-8 text-center">
         <h2 className="text-2xl font-serif text-emerald-900 mb-2">Want to understand your patterns better?</h2>
         <p className="text-emerald-700 mb-6">Unlock your personalized Wellness Journey with Premium.</p>
         <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-medium shadow-sm hover:bg-emerald-700 transition-colors">
            Learn More
         </button>
      </div>
    </div>
  );
}
