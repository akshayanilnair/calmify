/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./components/AuthContext.tsx";
import Navigation from "./components/Navigation.tsx";
import Home from "./views/Home.tsx";
import Mood from "./views/Mood.tsx";
import Chat from "./views/Chat.tsx";
import Wellness from "./views/Wellness.tsx";
import Progress from "./views/Progress.tsx";
import Profile from "./views/Profile.tsx";
import Login from "./views/Login.tsx";

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#FDFCF9] text-[#708D81]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-[#E0E0D5] border-t-[#708D81] rounded-full animate-spin mb-4"></div>
          <p className="font-serif italic">Breathing in...</p>
        </div>
      </div>
    );
  }
  
  return user ? (
    <div className="pb-20 md:pb-0 md:pl-64 min-h-screen bg-[#FDFCF9] font-sans text-[#2D3436]">
      {children}
      <Navigation />
    </div>
  ) : (
    <Navigate to="/login" />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/mood" element={<PrivateRoute><Mood /></PrivateRoute>} />
          <Route path="/chat" element={<PrivateRoute><Chat /></PrivateRoute>} />
          <Route path="/wellness" element={<PrivateRoute><Wellness /></PrivateRoute>} />
          <Route path="/progress" element={<PrivateRoute><Progress /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
