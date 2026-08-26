import { NavLink } from "react-router-dom";
import { Home, Smile, MessageCircle, Heart, BarChart2, User } from "lucide-react";
import { cn } from "../lib/utils.ts";

export default function Navigation() {
  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Support", path: "/chat", icon: MessageCircle },
    { name: "Mood", path: "/mood", icon: Smile },
    { name: "Wellness", path: "/wellness", icon: Heart },
    { name: "Progress", path: "/progress", icon: BarChart2 },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <>
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#FAF9F6] border-t border-[#E0E0D5] z-50 px-4 py-2 flex justify-between items-center">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center p-2 rounded-xl transition-colors",
                isActive ? "text-[#708D81]" : "text-[#A0A090] hover:text-[#708D81]"
              )
            }
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-bold">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Desktop Side Nav */}
      <nav className="hidden md:flex fixed top-0 left-0 bottom-0 w-64 bg-[#FAF9F6] border-r border-[#E0E0D5] z-50 flex-col p-6">
        <div className="flex items-center gap-2 mb-12 px-2">
          <div className="w-8 h-8 bg-[#708D81] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-full opacity-80"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#4A4A4A]">Calmify</span>
        </div>
        
        <div className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl transition-colors",
                  isActive 
                    ? "text-[#708D81] font-semibold bg-[#708D81]/10" 
                    : "text-[#A0A090] hover:text-[#708D81] hover:bg-[#708D81]/5"
                )
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>

        <div className="mt-auto p-4 bg-[#708D81]/10 rounded-2xl border border-[#708D81]/20">
           <p className="text-xs font-bold text-[#708D81] uppercase tracking-widest mb-1">Premium</p>
           <p className="text-xs text-[#5C6B64]">Unlock deep mood insights & patterns.</p>
        </div>
      </nav>
    </>
  );
}
