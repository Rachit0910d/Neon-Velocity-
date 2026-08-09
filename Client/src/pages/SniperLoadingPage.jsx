import React, { useState, useEffect } from 'react';

const SniperLoadingPage = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  // Auto increment progress for demonstration
  useEffect(() => {
    let currentP = 0;
    const interval = setInterval(() => {
      // Small random increments for realistic loading feel
      currentP += Math.random() * 2 + 0.5; 
      if (currentP >= 100) {
        currentP = 100;
        clearInterval(interval);
        if (onComplete) setTimeout(onComplete, 1500); // Wait for hit animation
      }
      setProgress(currentP);
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="w-full min-h-screen bg-gray-950 flex flex-col items-center justify-center overflow-hidden relative">
      {/* Background ambient light */}
      <div className="absolute inset-0 bg-blue-900/10 pointer-events-none"></div>

      <div className="z-10 w-full max-w-5xl px-4 flex flex-col items-center">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-8 tracking-[0.2em] uppercase" style={{ fontFamily: 'monospace' }}>
          {progress === 100 ? 'Target Eliminated' : 'Loading Match...'} 
          <span className="text-cyan-400 ml-4">{Math.floor(progress)}%</span>
        </h1>

        <SniperLoadingAnimation progress={progress} />
        
        {/* Progress bar fallback/accent */}
        <div className="w-full max-w-2xl h-3 bg-gray-800 rounded-full mt-12 overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.8)] border border-gray-700">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-100 ease-linear shadow-[0_0_15px_#22d3ee]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const SniperLoadingAnimation = ({ progress }) => {
  const bulletStartX = 245;
  const bulletEndX = 700;
  const bulletY = 196; // Gun barrel absolute Y center

  // Ensure progress is clamped
  const p = Math.max(0, Math.min(progress, 100));

  const bulletX = bulletStartX + (bulletEndX - bulletStartX) * (p / 100);

  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let bulletOpacity = 0;

  // Cinematic zoom and pan
  if (p > 0 && p < 100) {
    scale = 2.4; // Zoom level
    translateX = 400 - bulletX * scale; // Keep bullet X centered
    translateY = 200 - bulletY * scale; // Keep bullet Y centered
    bulletOpacity = 1;
  } else if (p === 100) {
    scale = 1;
    translateX = 0;
    translateY = 0;
    bulletOpacity = 0; // Bullet hit
  }

  // Dynamic transition for smooth panning vs snappy zoom out
  let transitionStyle = 'transform 0.1s linear';
  if (p === 0 || p === 100) {
    transitionStyle = 'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
  } else if (p < 5) {
    transitionStyle = 'transform 0.4s ease-out';
  }

  return (
    <div className="w-full aspect-[2/1] border-2 border-gray-700/50 rounded-xl overflow-hidden bg-[#0f172a] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative">
      <svg viewBox="0 0 800 400" className="w-full h-full block">
        <g style={{ transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`, transition: transitionStyle }}>
          
          {/* Ground */}
          <rect x="0" y="300" width="800" height="100" fill="#1e293b" />
          <line x1="0" y1="300" x2="800" y2="300" stroke="#334155" strokeWidth="4" />
          
          {/* Ground Details for sense of speed */}
          {[...Array(25)].map((_, i) => (
            <rect key={i} x={i * 32} y="310" width="12" height="4" fill="#334155" rx="2" />
          ))}

          {/* Background Scenery Objects */}
          <g className="scenery">
            {/* Some crates */}
            <rect x="350" y="260" width="40" height="40" fill="#334155" stroke="#0f172a" strokeWidth="2" rx="4" />
            <rect x="375" y="220" width="35" height="40" fill="#475569" stroke="#0f172a" strokeWidth="2" rx="4" />
            <rect x="520" y="270" width="30" height="30" fill="#334155" stroke="#0f172a" strokeWidth="2" rx="4" />
            
            {/* Simple grass */}
            <path d="M 400 300 Q 405 280 410 300" fill="none" stroke="#4ade80" strokeWidth="2" opacity="0.6"/>
            <path d="M 405 300 Q 410 270 415 300" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.6"/>
          </g>

          {/* Target (Enemy) */}
          <g style={{ 
            transform: p === 100 ? 'rotate(85deg) translate(20px, -50px)' : 'rotate(0deg)', 
            transformOrigin: '700px 300px', 
            transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
          }}>
            {/* Hit Splatter */}
            <circle cx="700" cy="196" r={p === 100 ? 25 : 0} fill="#ef4444" opacity={p === 100 ? 0 : 0.9} style={{ transition: 'r 0.2s ease-out, opacity 0.5s 0.2s' }} />
            
            {/* Enemy Body */}
            <line x1="700" y1="250" x2="700" y2="180" stroke="#f87171" strokeWidth="6" strokeLinecap="round" />
            <circle cx="700" cy="160" r="14" fill="#f87171" />
            
            {/* Enemy Face */}
            <circle cx="695" cy="158" r="3" fill="#7f1d1d" />
            {p === 100 ? (
               <path d="M 692 165 L 698 165" stroke="#7f1d1d" strokeWidth="2" /> // Dead
            ) : (
               <path d="M 692 166 Q 695 163 698 166" stroke="#7f1d1d" strokeWidth="2" /> // Worried
            )}

            {/* Enemy Limbs */}
            <line x1="700" y1="250" x2="685" y2="300" stroke="#f87171" strokeWidth="6" strokeLinecap="round" />
            <line x1="700" y1="250" x2="715" y2="300" stroke="#f87171" strokeWidth="6" strokeLinecap="round" />
            <line x1="700" y1="190" x2="685" y2="225" stroke="#f87171" strokeWidth="5" strokeLinecap="round" />
            <line x1="700" y1="190" x2="715" y2="225" stroke="#f87171" strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* Shooter (Player) */}
          <g>
            {/* Player Body */}
            <line x1="100" y1="250" x2="100" y2="180" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
            <circle cx="100" cy="160" r="14" fill="#4ade80" />
            
            {/* Player Gear */}
            <rect x="105" y="153" width="14" height="6" fill="#111827" rx="2" /> {/* Goggles */}
            <path d="M 90 150 Q 100 140 110 150" fill="none" stroke="#22c55e" strokeWidth="3" /> {/* Helmet */}

            {/* Player Legs */}
            <line x1="100" y1="250" x2="85" y2="300" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
            <line x1="100" y1="250" x2="125" y2="300" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />

            {/* Back Arm (Right Arm to Stock) */}
            <line x1="100" y1="190" x2="75" y2="200" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" /> 
            
            {/* AWM Sniper Rifle */}
            <g transform={`translate(65, 185) ${p > 0 && p < 15 ? 'translate(-5, -2) rotate(-2)' : ''}`} style={{ transition: 'transform 0.1s' }}>
              <rect x="0" y="5" width="40" height="15" fill="#374151" rx="3" /> {/* Stock */}
              <rect x="40" y="5" width="50" height="12" fill="#1f2937" /> {/* Receiver */}
              <rect x="60" y="17" width="15" height="15" fill="#111827" /> {/* Magazine */}
              <rect x="90" y="8" width="80" height="6" fill="#4b5563" /> {/* Long Barrel */}
              <rect x="45" y="-6" width="45" height="10" fill="#111827" rx="2" /> {/* Scope */}
              <rect x="50" y="4" width="6" height="3" fill="#9ca3af" /> {/* Scope Mount */}
              <rect x="75" y="4" width="6" height="3" fill="#9ca3af" /> {/* Scope Mount */}
              <rect x="165" y="6" width="15" height="10" fill="#1f2937" rx="2" /> {/* Muzzle Brake */}
            </g>

            {/* Front Arm (Left Arm to Handguard) */}
            <line x1="100" y1="190" x2="135" y2="200" stroke="#4ade80" strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* Muzzle Flash Effect */}
          <g style={{ opacity: p > 0 && p < 5 ? 1 : 0, transition: 'opacity 0.1s' }}>
             <path d="M 245 196 L 270 180 L 260 196 L 285 198 L 260 205 L 270 215 Z" fill="#fef08a" />
             <circle cx="245" cy="196" r="16" fill="#fde047" opacity="0.7" />
          </g>

          {/* Bullet & Trail */}
          <g style={{ opacity: bulletOpacity, transform: `translate(${bulletX}px, ${bulletY}px)` }}>
            {/* Supersonic speed lines behind bullet */}
            <line x1="-250" y1="0" x2="-20" y2="0" stroke="url(#trail-gradient)" strokeWidth="3" />
            <line x1="-150" y1="-3" x2="-10" y2="-3" stroke="rgba(252, 211, 77, 0.4)" strokeWidth="1" />
            <line x1="-150" y1="3" x2="-10" y2="3" stroke="rgba(252, 211, 77, 0.4)" strokeWidth="1" />
            
            {/* The Bullet itself */}
            <ellipse cx="5" cy="0" rx="12" ry="4" fill="#fef08a" />
            <ellipse cx="5" cy="0" rx="12" ry="4" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          </g>

        </g>
        
        {/* SVG Defs for Gradients */}
        <defs>
          <linearGradient id="trail-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(252, 211, 77, 0)" />
            <stop offset="100%" stopColor="rgba(252, 211, 77, 0.9)" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Scope / Target Lock UI Overlay during bullet travel */}
      {p > 5 && p < 100 && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center animate-fade-in">
          <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-cyan-500/40 rounded-full relative animate-pulse shadow-[inset_0_0_20px_rgba(34,211,238,0.2)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-6 sm:h-10 bg-cyan-400/60"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-6 sm:h-10 bg-cyan-400/60"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-6 sm:w-10 h-1 bg-cyan-400/60"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 sm:w-10 h-1 bg-cyan-400/60"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400"></div>
            
            {/* Decorative Scope Text */}
            <div className="absolute bottom-4 right-8 text-cyan-400/60 text-xs font-mono tracking-widest hidden sm:block">
              SPD: MACH 2.5
            </div>
            <div className="absolute top-4 left-8 text-cyan-400/60 text-xs font-mono tracking-widest hidden sm:block">
              AWM_PROJ
            </div>
          </div>
          {/* Subtle Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(0,0,0,0.6)_100%)]"></div>
        </div>
      )}
    </div>
  );
};

export default SniperLoadingPage;
