import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Users, 
  Award, 
  MapPin, 
  TrendingUp, 
  CheckCircle, 
  BookOpen, 
  Trophy, 
  ChevronRight, 
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  Shield,
  Layers,
  HelpCircle,
  X
} from 'lucide-react';

export default function App() {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [currentCityArea, setCurrentCityArea] = useState("Mumbai");

  // Subtle rotation of popular Mumbai chess hubs to make it hyper-local
  const mumbaiAreas = [
    "Marine Drive", "Bandra", "Andheri", "Colaba", "Powai", "Dadar", "Juhu", "Chembur"
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % mumbaiAreas.length;
      setCurrentCityArea(mumbaiAreas[index]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timer: any;
    if (isRedirecting && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (isRedirecting && countdown === 0) {
      // Perform simulated redirect to main chess website
      window.open("https://rathishchess.com", "_blank");
      setIsRedirecting(false);
      setCountdown(3);
    }
    return () => clearTimeout(timer);
  }, [isRedirecting, countdown]);

  const handleExploreCourses = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsRedirecting(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900 font-sans antialiased selection:bg-amber-100 selection:text-amber-900 relative overflow-x-hidden">
      
      {/* BACKGROUND AESTHETICS (Subtle Mumbai Sunset Aura & Grid Line Orbitals) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[850px] pointer-events-none overflow-hidden -z-10">
        {/* Soft warmth gradient simulating Queen's Necklace Golden Hour */}
        <div className="absolute top-[-10%] left-[10%] w-[80%] h-[60%] rounded-full bg-gradient-to-b from-amber-100/30 via-rose-50/15 to-transparent blur-[120px]" />
        
        {/* Subtle grid lines & orbital rings matching reference design */}
        <svg className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[1100px] h-[700px] opacity-40" viewBox="0 0 1100 700" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="550" cy="450" r="400" stroke="url(#grid-gradient-1)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="550" cy="450" r="280" stroke="url(#grid-gradient-2)" strokeWidth="1.5" />
          <circle cx="550" cy="450" r="160" stroke="url(#grid-gradient-1)" strokeWidth="0.75" strokeDasharray="2 4" />
          
          {/* Subtle Bandra-Worli Sea Link & Gateway Line Art Silhouette at the base */}
          <path d="M 100 580 L 250 580 L 290 490 L 330 580 L 400 580 Q 450 550 500 580 L 600 580 Q 640 520 680 580 L 1000 580" stroke="#E5D5B3" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          {/* Bridge Cables */}
          <line x1="290" y1="490" x2="220" y2="580" stroke="#E5D5B3" strokeWidth="0.75" opacity="0.4" />
          <line x1="290" y1="490" x2="250" y2="580" stroke="#E5D5B3" strokeWidth="0.75" opacity="0.4" />
          <line x1="290" y1="490" x2="270" y2="580" stroke="#E5D5B3" strokeWidth="0.75" opacity="0.4" />
          <line x1="290" y1="490" x2="310" y2="580" stroke="#E5D5B3" strokeWidth="0.75" opacity="0.4" />
          <line x1="290" y1="490" x2="330" y2="580" stroke="#E5D5B3" strokeWidth="0.75" opacity="0.4" />
          <line x1="290" y1="490" x2="360" y2="580" stroke="#E5D5B3" strokeWidth="0.75" opacity="0.4" />

          {/* Gateway of India Tiny Skyline element */}
          <path d="M 820 580 L 820 540 L 830 540 L 830 515 L 855 515 L 855 500 L 860 500 Q 875 480 890 500 L 895 500 L 895 515 L 920 515 L 920 540 L 930 540 L 930 580" fill="none" stroke="#E5D5B3" strokeWidth="1.5" opacity="0.5" />
          <path d="M 865 580 L 865 545 Q 875 535 885 545 L 885 580" fill="none" stroke="#E5D5B3" strokeWidth="1.2" opacity="0.5" />

          <defs>
            <linearGradient id="grid-gradient-1" x1="0" y1="0" x2="1100" y2="700" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E5E7EB" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#D4AF37" stopOpacity="0.25" />
              <stop offset="1" stopColor="#E5E7EB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="grid-gradient-2" x1="1100" y1="0" x2="0" y2="700" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D4AF37" stopOpacity="0.05" />
              <stop offset="0.5" stopColor="#D4AF37" stopOpacity="0.4" />
              <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/70 backdrop-blur-md border-b border-neutral-100/80 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Premium Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
              {/* Premium Gold Minimal Knight Chess SVG */}
              <svg className="w-6 h-6 text-[#D4AF37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" />
                <path d="M12 7V3" />
                <path d="M14 5H10" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-semibold text-lg tracking-wide text-neutral-900 leading-tight">Rathish Chess</span>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#D4AF37]">Mumbai Club</span>
            </div>
          </a>

          {/* Location Badge (Responsive hidden) */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs text-neutral-600 font-medium border border-neutral-200/50">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Serving players in </span>
            <span className="text-neutral-950 font-semibold inline-flex items-center gap-1">
              {currentCityArea} <MapPin className="w-3 h-3 text-[#D4AF37]" />
            </span>
          </div>

          {/* Premium Conversion CTA */}
          <div>
            <button 
              onClick={handleExploreCourses}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-neutral-900 hover:bg-[#D4AF37] hover:text-neutral-950 transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
            >
              Explore Courses
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-24 md:pt-16 md:pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Target Audience Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200/60 text-xs font-medium text-[#996515] mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Exclusive Mumbai Chess Community</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal text-neutral-950 tracking-tight leading-[1.1] mb-6">
            Are You From <span className="relative inline-block font-semibold">
              Mumbai?
              <span className="absolute bottom-1.5 left-0 w-full h-[6px] bg-[#D4AF37]/20 rounded-full -z-10" />
            </span>
          </h1>

          {/* Hero Subheadline */}
          <p className="text-lg md:text-xl text-neutral-600 font-normal max-w-2xl mx-auto leading-relaxed mb-10">
            Looking for a chess community that helps you learn, improve, and compete with serious players across Mumbai.
          </p>

          {/* CTA Buttons Block */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-5">
            <button
              onClick={handleExploreCourses}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-900 hover:bg-[#D4AF37] text-white hover:text-neutral-950 text-base font-semibold uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-[#D4AF37]/20 transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 group"
            >
              Explore Courses
              <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            
            <button
              onClick={handleExploreCourses}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-neutral-50 text-neutral-900 text-base font-semibold border border-neutral-200/80 transition-all duration-300 shadow-sm flex items-center justify-center gap-2"
            >
              View Mumbai Tournaments
            </button>
          </div>

          {/* Secondary reassurance text below CTA */}
          <p className="text-xs text-neutral-500 font-medium tracking-wide mb-16">
            Join hundreds of chess enthusiasts learning and growing together.
          </p>

          {/* HERO VISUAL (Replacing standard phone mockup with floating glassmorphic widgets & premium chess SVGs) */}
          <div className="relative w-full max-w-3xl mx-auto aspect-[16/10] rounded-3xl bg-gradient-to-tr from-neutral-50 to-white/80 border border-neutral-200/40 shadow-2xl p-6 md:p-12 overflow-hidden flex items-center justify-center">
            
            {/* Subtle warm center glow */}
            <div className="absolute inset-0 bg-radial-gradient from-amber-100/20 via-transparent to-transparent pointer-events-none" />

            {/* Premium Isometric Chessboard Base */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 transform rotate-x-12 rotate-y-[-12deg] flex items-center justify-center">
              <svg className="w-full h-full drop-shadow-[0_20px_50px_rgba(212,175,55,0.15)]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Board grid background */}
                <rect x="50" y="50" width="300" height="300" rx="24" fill="#1C1C1C" />
                <rect x="58" y="58" width="284" height="284" rx="16" fill="#FBF9F4" />
                
                {/* 4x4 minimalist premium checkered preview inside */}
                {Array.from({ length: 4 }).map((_, r) => 
                  Array.from({ length: 4 }).map((_, c) => {
                    const isDark = (r + c) % 2 === 1;
                    return (
                      <rect 
                        key={`${r}-${c}`} 
                        x={58 + c * 71} 
                        y={58 + r * 71} 
                        width="71" 
                        height="71" 
                        fill={isDark ? "#D4AF37" : "transparent"} 
                        opacity={isDark ? "0.1" : "1"} 
                      />
                    );
                  })
                )}
                
                {/* Decorative gold chess piece line vector (King) in the center */}
                <path d="M 200 120 L 200 280 M 160 280 L 240 280 M 170 170 C 170 130 230 130 230 170 L 215 250 L 185 250 Z M 185 110 L 215 110" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
                <circle cx="200" cy="110" r="8" fill="#1C1C1C" stroke="#D4AF37" strokeWidth="2" />
              </svg>
            </div>

            {/* FLOATING GLASSMORPHIC CARDS (Mirroring the visual structure of your reference image) */}
            
            {/* Widget 1: Weekly Tournaments (Top Left) */}
            <div className="absolute top-[8%] left-[4%] md:left-[8%] p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-neutral-200/50 shadow-lg transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 flex items-center gap-3.5 max-w-[200px] text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/50 flex items-center justify-center text-[#D4AF37] shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900">Weekly Tournaments</h4>
                <p className="text-[10px] text-neutral-500 font-medium">Compete live every Sunday</p>
              </div>
            </div>

            {/* Widget 2: Rated Practice Games (Bottom Left) */}
            <div className="absolute bottom-[10%] left-[2%] md:left-[6%] p-4 rounded-2xl bg-white/85 backdrop-blur-md border border-neutral-200/50 shadow-xl transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 max-w-[210px] text-left">
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">Live Practice</span>
                <span className="px-2 py-0.5 rounded-full bg-rose-50 text-[9px] font-bold text-rose-600 animate-pulse">● LIVE</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Rated Matches</h4>
                  <p className="text-[10px] text-[#996515] font-semibold">Active: +1,240 Mumbai</p>
                </div>
              </div>
            </div>

            {/* Widget 3: Mumbai Chess Community (Top Right) */}
            <div className="absolute top-[10%] right-[4%] md:right-[8%] p-4 rounded-2xl bg-[#E6F4EA]/90 backdrop-blur-md border border-emerald-200/40 shadow-lg transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-300 flex items-center gap-3.5 max-w-[220px] text-left">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-neutral-900 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                  MC
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-neutral-900">Mumbai League</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[8px] font-bold text-neutral-800">8 Items</span>
                </div>
                <p className="text-[10px] text-neutral-600 font-medium">Highly collaborative group</p>
              </div>
            </div>

            {/* Widget 4: Expert Guidance (Bottom Right) */}
            <div className="absolute bottom-[12%] right-[2%] md:right-[6%] p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-neutral-200/50 shadow-xl transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 max-w-[210px] text-left">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-neutral-300 border-2 border-white flex items-center justify-center text-[10px] font-bold">R</div>
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] border-2 border-white flex items-center justify-center text-[10px] text-neutral-900 font-bold">★</div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">Expert Guidance</h4>
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-xs">★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* BRAND TRUST LOGOS (Minimalist, subtle, monochrome style representing affiliated Mumbai networks/academies) */}
          <div className="mt-20">
            <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest mb-6">
              Recognized Chess Network Partnerships Across Maharashtra
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-neutral-900 font-serif font-bold text-sm tracking-widest">BOMBAY CHESS ASSN</span>
              <span className="text-neutral-900 font-sans font-black text-sm tracking-wider">MAHARASHTRA CHESS FED</span>
              <span className="text-[#D4AF37] font-serif font-semibold text-sm italic">Marine Drive Chess</span>
              <span className="text-neutral-900 font-sans font-bold text-xs uppercase tracking-widest">Sanjay Gandhi Club</span>
              <span className="text-neutral-900 font-serif font-medium text-sm">SUBURBAN CHESS LEAGUE</span>
            </div>
          </div>

        </div>
      </section>

      {/* TRUST SECTION ("Why Mumbai Players Choose Rathish Chess") */}
      <section className="bg-white border-y border-neutral-200/40 py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold">Designed For Success</span>
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mt-2 font-normal">
              Why Mumbai Players Choose Rathish Chess
            </h2>
            <div className="w-12 h-[2px] bg-[#D4AF37] mx-auto mt-4" />
          </div>

          {/* 3 Minimalist Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Learn Faster */}
            <div className="group p-8 rounded-3xl bg-[#FAFAFA] border border-neutral-200/50 hover:bg-white hover:border-[#D4AF37]/30 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-neutral-950 flex items-center justify-center text-white mb-6 group-hover:bg-[#D4AF37] group-hover:text-neutral-950 transition-colors duration-300">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2.5">Learn Faster</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Structured lessons tailored carefully for all skill levels—from fundamental rules to complex grandmaster endgames.
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-100/10 to-transparent rounded-bl-full pointer-events-none" />
            </div>

            {/* Card 2: Play Regularly */}
            <div className="group p-8 rounded-3xl bg-[#FAFAFA] border border-neutral-200/50 hover:bg-white hover:border-[#D4AF37]/30 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-neutral-950 flex items-center justify-center text-white mb-6 group-hover:bg-[#D4AF37] group-hover:text-neutral-950 transition-colors duration-300">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2.5">Play Regularly</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Compete in ongoing practice games, tournaments, and localized challenges created to test your strategic growth.
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-100/10 to-transparent rounded-bl-full pointer-events-none" />
            </div>

            {/* Card 3: Community Driven */}
            <div className="group p-8 rounded-3xl bg-[#FAFAFA] border border-neutral-200/50 hover:bg-white hover:border-[#D4AF37]/30 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-neutral-950 flex items-center justify-center text-white mb-6 group-hover:bg-[#D4AF37] group-hover:text-neutral-950 transition-colors duration-300">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-neutral-900 mb-2.5">Community Driven</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Connect deeply with fellow chess enthusiasts from all over Mumbai. Share theory, review games, and grow collectively.
              </p>
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-100/10 to-transparent rounded-bl-full pointer-events-none" />
            </div>

          </div>

        </div>
      </section>

      {/* COMMUNITY HIGHLIGHT */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#FAFAFA] to-white relative overflow-hidden">
        {/* Abstract decorative graphic behind text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02]">
          <span className="text-[300px] font-bold font-serif select-none">MUMBAI</span>
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="text-xs uppercase tracking-widest font-bold text-[#D4AF37]">The Rathish Chess Blueprint</span>
          <h2 className="text-2xl md:text-3xl font-serif text-neutral-900 font-normal mt-2.5 mb-6">
            More Than Just Courses
          </h2>
          
          <blockquote className="text-lg md:text-xl text-neutral-700 font-normal italic leading-relaxed max-w-2xl mx-auto">
            "Whether you're a beginner learning your first opening or an experienced player preparing for tournaments, Rathish Chess provides a supportive environment to improve consistently."
          </blockquote>

          {/* Clean small sub-elements for trust */}
          <div className="mt-8 flex justify-center items-center gap-6 text-xs font-semibold text-neutral-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Active Mentorship
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-300" />
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-[#D4AF37]" /> FIDE Rated Practice Modules
            </span>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 px-6 bg-neutral-950 text-white relative overflow-hidden">
        {/* Background gradient lines for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_50%)]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold mb-4 inline-block">
            Take Your Next Strategic Step
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white font-normal tracking-tight leading-tight mb-6 max-w-2xl mx-auto">
            Ready To Join Mumbai's Growing Chess Community?
          </h2>

          <p className="text-neutral-400 text-sm md:text-base mb-10 max-w-md mx-auto">
            Gain immediate access to premium curriculum, local matches, and professional training resources.
          </p>

          <div className="flex flex-col items-center justify-center gap-4">
            <button
              onClick={handleExploreCourses}
              className="px-10 py-5 rounded-full bg-[#D4AF37] hover:bg-white text-neutral-950 font-bold uppercase tracking-wider text-sm transition-all duration-300 shadow-2xl shadow-[#D4AF37]/10 flex items-center gap-2 group active:scale-95"
            >
              Explore Courses
              <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            
            <span className="text-xs text-neutral-500 tracking-wide mt-2">
              Start your chess journey today.
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-950 text-neutral-500 border-t border-neutral-900 py-12 px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright text */}
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-neutral-300">Rathish Chess © 2026</p>
            <p className="text-xs text-neutral-500 mt-1">Master the board, master the game.</p>
          </div>

          {/* Quick links & Mumbai localization metadata */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-xs font-semibold uppercase tracking-widest">
            <span className="text-neutral-400">Mumbai</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-neutral-700" />
            <span className="text-neutral-400">Online Learning</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-neutral-700" />
            <span className="text-[#D4AF37]">Chess Community</span>
          </div>

        </div>
      </footer>

      {/* PREMIUM TRANSITION MODAL (Activated upon CTA clicks for beautiful interactive user experience) */}
      {isRedirecting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md transition-opacity duration-300">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center shadow-2xl relative overflow-hidden border border-neutral-100">
            
            {/* Elegant Background Gold Accents */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-neutral-900 via-[#D4AF37] to-neutral-900" />
            
            {/* Close button */}
            <button 
              onClick={() => setIsRedirecting(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Chess Knight Icon with pulse background */}
            <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mx-auto mb-6 relative">
              <span className="absolute inset-0 rounded-2xl bg-[#D4AF37]/5 animate-ping" />
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" />
              </svg>
            </div>

            <h3 className="text-xl font-serif text-neutral-950 font-normal mb-2.5">
              Connecting You to the Rathish Chess Portal
            </h3>
            
            <p className="text-neutral-500 text-xs leading-relaxed mb-6 max-w-xs mx-auto">
              Preparing your localized courses list for the Mumbai region. You will unlock expert mentors and regular community matches.
            </p>

            {/* Simulated matching/loading steps */}
            <div className="space-y-2 text-left max-w-xs mx-auto mb-8 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Scanning active Mumbai league vacancies</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Checking grandmaster training syllabus</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                <span className="w-4 h-4 rounded-full border-2 border-neutral-300 border-t-[#D4AF37] animate-spin shrink-0" />
                <span className="animate-pulse">Launching main portal...</span>
              </div>
            </div>

            {/* Manual override / progress link */}
            <div className="flex flex-col gap-3">
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden mb-1">
                <div 
                  className="bg-[#D4AF37] h-full transition-all duration-1000 ease-linear"
                  style={{ width: `${((3 - countdown) / 3) * 100}%` }}
                />
              </div>
              
              <a
                href="https://rathishchess.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-neutral-950 hover:bg-[#D4AF37] text-white hover:text-neutral-950 font-semibold text-xs uppercase tracking-wider transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Redirecting in {countdown}s or click here
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
