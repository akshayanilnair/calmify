import { useAuth } from "../components/AuthContext.tsx";
import { LogOut, Settings, Award } from "lucide-react";

export default function Profile() {
  const { profile, signOut } = useAuth();

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-10 pt-12 md:pt-16">
      <header className="mb-10 text-center">
        <div className="w-24 h-24 bg-stone-200 rounded-full mx-auto mb-4 overflow-hidden border-4 border-white shadow-sm">
          {profile?.photoUrl ? (
            <img src={profile.photoUrl} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-3xl text-stone-400 font-bold">
              {profile?.name?.charAt(0) || "U"}
            </div>
          )}
        </div>
        <h1 className="text-3xl font-serif text-stone-800 mb-1">{profile?.name}</h1>
        <p className="text-stone-500">{profile?.email}</p>
      </header>

      <div className="bg-white rounded-[2rem] border border-stone-100 shadow-sm mb-8 overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-stone-100">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                 <Award className="w-5 h-5" />
              </div>
              <div>
                 <div className="font-bold text-stone-800">Calm Points</div>
                 <div className="text-sm text-stone-500">Current Balance</div>
              </div>
           </div>
           <div className="text-2xl font-bold text-emerald-600">{profile?.calmPoints || 0}</div>
        </div>
        
        <div className="p-4 bg-stone-50 text-center text-sm text-stone-500">
           Keep checking in and doing activities to earn points!
        </div>
      </div>

      <div className="space-y-4">
         <button className="w-full bg-white p-6 rounded-[1.5rem] border border-stone-100 shadow-sm flex items-center justify-between text-stone-700 hover:bg-stone-50 transition-colors">
            <div className="flex items-center gap-4">
               <Settings className="w-5 h-5 text-stone-400" />
               <span className="font-medium">Settings & Privacy</span>
            </div>
         </button>
         
         <button onClick={signOut} className="w-full bg-white p-6 rounded-[1.5rem] border border-stone-100 shadow-sm flex items-center justify-between text-red-600 hover:bg-red-50 transition-colors">
            <div className="flex items-center gap-4">
               <LogOut className="w-5 h-5" />
               <span className="font-medium">Sign Out</span>
            </div>
         </button>
      </div>
    </div>
  );
}
