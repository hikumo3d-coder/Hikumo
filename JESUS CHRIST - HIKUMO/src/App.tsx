/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  X, 
  Clock, 
  Globe, 
  Wifi, 
  WifiOff, 
  Mail, 
  Instagram, 
  Linkedin
} from 'lucide-react';
import { PROJECTS } from './data';
import { Project } from './types';

export default function App() {
  // States
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cgi' | 'motion' | 'spatial'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lowBandwidthMode, setLowBandwidthMode] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [scrollY, setScrollY] = useState<number>(0);
  const [activeMediaTab, setActiveMediaTab] = useState<'still' | 'video'>('still');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // Video hover state tracker (to handle playing direct loops)
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  // Live clock: updating every second (tracking Antananarivo, Madagascar EAT/GMT+3 Indian Time)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Indian/Antananarivo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setCurrentTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Tracking scroll to adapt top-bar visual geometry and fade-out behavior
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove3D = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xRelative = (x / rect.width) * 2 - 1;
    const yRelative = (y / rect.height) * 2 - 1;
    
    card.style.setProperty('--rx', `${yRelative * -5}deg`);
    card.style.setProperty('--ry', `${xRelative * 5}deg`);
    card.style.setProperty('--mx', `${xRelative}`);
    card.style.setProperty('--my', `${yRelative}`);
  };

  const handleMouseLeave3D = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--mx', '0');
    card.style.setProperty('--my', '0');
  };

  const copyEmailAddress = () => {
    navigator.clipboard.writeText('hikumo3d@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Filter project lists
  const filteredProjects = selectedCategory === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedCategory);

  // Progressive Image Loader component
  const ProgressiveImage = ({ src, alt, className }: { src: string, alt: string, className: string }) => {
    return (
      <div className="relative w-full h-full bg-[#0d0d0d] overflow-hidden">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${className}`}
        />
      </div>
    );
  };

  // Compute header opacity (fades out completely over 180px scroll distance to not disturb below)
  const headerOpacity = Math.max(0, 1 - scrollY / 180);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/20 selection:text-white font-sans flex flex-col antialiased custom-font relative overflow-hidden">
      
      {/* 1. Header & Navigation Rails */}
      <header 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4 border-white/10' 
            : 'bg-transparent py-8 border-transparent'
        }`}
        style={{
          opacity: headerOpacity,
          transform: `translateY(${(1 - headerOpacity) * -12}px)`,
          pointerEvents: headerOpacity < 0.1 ? 'none' : 'auto'
        }}
      >
        <div className="w-full px-6 md:px-10 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex flex-col text-left">
            <a href="#hero" className="text-xl md:text-3xl font-extrabold tracking-tightest leading-none text-white hover:opacity-80 transition-opacity uppercase">
              HIKUMO
            </a>
            <span className="text-[9px] uppercase mt-1 text-[#666] tracking-ultra-wide">
              Freelance 3D Artist & Animator
            </span>
          </div>

          {/* Right Metrics / Quick Widgets */}
          <div className="flex items-center space-x-6 md:space-x-10 text-xs text-[#888888]">
            
            {/* Live pulsing availability badge (Header only ring animation) */}
            <div className="hidden md:flex items-center space-x-2 bg-[#0d0d0d] px-3 py-1.5 border border-white/10 rounded-full">
              <span className="status-pulse-header"></span>
              <span className="text-[10px] uppercase tracking-ultra-wide text-neutral-400">
                Available / Antananarivo
              </span>
            </div>

            {/* Time Widget */}
            <div className="flex items-center space-x-2 font-mono text-[11px] bg-white/[0.02] border border-white/10 px-3 py-1.5 rounded-sm">
              <Clock size={11} className="text-[#3b82f6]" />
              <span className="text-white tracking-widest">{currentTime || '09:10:44'}</span>
              <span className="text-[9px] text-[#3b82f6] font-bold">GMT+3</span>
            </div>

            {/* Bandwidth mode picker */}
            <button 
              onClick={() => setLowBandwidthMode(!lowBandwidthMode)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-sm border transition-all duration-300 font-mono text-[9px] tracking-widest uppercase cursor-pointer ${
                lowBandwidthMode 
                  ? 'border-neutral-700 bg-neutral-900/60 text-[#dfdfdf]' 
                  : 'border-white/10 bg-white/[0.01] hover:bg-white/[0.04] text-[#888888] hover:text-[#cccccc]'
              }`}
              title={lowBandwidthMode ? "Switch to High-Fidelity Graphics" : "Switch to Eco/Low-Bandwidth Mode"}
            >
              {lowBandwidthMode ? (
                <>
                  <WifiOff size={11} className="text-amber-500/80" />
                  <span>Eco Mode</span>
                </>
              ) : (
                <>
                  <Wifi size={11} className="text-blue-500/80" />
                  <span>High-Fid</span>
                </>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Areas */}
      <main className="flex-grow pt-32 pb-24 w-full flex flex-col space-y-24 md:space-y-36">
        
        {/* 2. Hero Statement */}
        <section id="hero" className="pt-8 md:pt-16 pb-4 px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            
            {/* Left Column: Big Brand Name Title */}
            <div className="md:col-span-7 flex flex-col animate-fade-slide-up">
              <div className="text-[10px] uppercase tracking-ultra-wide text-blue-500 font-bold mb-6 flex items-center space-x-2">
                <span className="status-pulse"></span>
                <span>Independent 3D / Digital Design</span>
              </div>
              <h1 
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientX - rect.left) / rect.width) * 100;
                  const y = ((e.clientY - rect.top) / rect.height) * 100;
                  e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
                  e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
                }}
                className="relative text-[12vw] sm:text-[10vw] md:text-[8vw] font-extrabold tracking-tightest leading-[0.85] text-white uppercase text-left group select-none transition-all duration-500 flex flex-col justify-start cursor-default"
              >
                {/* Line 1 */}
                <div className="flex items-baseline transition-all duration-500 ease-out">
                   <span className="text-white">HIKU</span>
                   <span 
                     className="inline-block overflow-hidden group-hover:overflow-visible transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-w-0 opacity-0 origin-left group-hover:max-w-[20vw] group-hover:opacity-100 group-hover:duration-[150ms] group-hover:ease-out font-extrabold whitespace-nowrap pl-0 pr-4 pb-2 title-glass-fluid"
                   >
                     MO
                   </span>
                </div>

                {/* Line 2 */}
                <div className="flex items-baseline transition-all duration-500 ease-out relative">
                  <span className="text-white">MO</span>
                  <span 
                    className="inline-block overflow-hidden group-hover:overflow-visible transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-w-0 opacity-0 origin-left group-hover:max-w-[40vw] group-hover:opacity-100 group-hover:duration-[150ms] group-hover:ease-out font-extrabold whitespace-nowrap pl-0 pr-6 title-glass-fluid"
                  >
                    TION
                  </span>
                </div>
              </h1>
            </div>

            {/* Right Column: Mini Subtitle and Descriptive Paragraph */}
            <div className="md:col-span-5 space-y-4 pb-2 animate-fade-slide-up delay-200">
              <p className="text-xs md:text-sm font-sans font-semibold tracking-wider text-neutral-200 uppercase">
                Freelance 3D Artist &amp; Animator
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light max-w-sm">
                Based in <span className="text-neutral-300 hover:text-blue-500 transition-colors duration-300 italic cursor-pointer">Antananarivo, Madagascar</span>.
              </p>
              <div className="pt-2">
                <a 
                  href="https://www.instagram.com/hikumo.mov/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 text-[10px] text-neutral-300 hover:text-white transition-all duration-300 group font-sans font-medium tracking-widest uppercase border border-white/10 px-4 py-2 rounded-sm hover:border-white/20 hover:bg-white/[0.02]"
                >
                  <Instagram size={11} className="text-neutral-500 group-hover:text-blue-400 transition-colors duration-300" />
                  <span>@HIKUMO.MOV</span>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* 3. Filter/Portfolio Section */}
        <section className="flex flex-col space-y-12 w-full">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-6 gap-6 px-6 md:px-10">
            <div className="space-y-1 text-left">
              <div className="text-[10px] uppercase tracking-ultra-wide text-[#666]">INDEXED WORKS</div>
              <h2 className="text-lg md:text-xl font-medium tracking-tight text-white uppercase font-sans">PROJECTS</h2>
            </div>
            
            {/* Minimal Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'cgi', 'motion', 'spatial'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 hover:opacity-100 transition-all font-mono text-[11px] tracking-wider uppercase rounded-sm border cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white border-blue-500 font-medium shadow-[0_0_15px_rgba(37,99,235,0.35)]'
                      : 'border-white/10 hover:border-white/20 text-neutral-400 hover:text-white bg-white/[0.01] hover:bg-white/[0.03]'
                  }`}
                >
                  {cat === 'all' && 'All Projects'}
                  {cat === 'cgi' && 'CGI / Still Frames'}
                  {cat === 'motion' && 'Motion Design'}
                  {cat === 'spatial' && 'Spatial / Architectural'}
                </button>
              ))}
            </div>
          </div>

          {/* Low Bandwidth Warning Alert */}
          {lowBandwidthMode && (
            <div className="mx-6 md:mx-10 p-4 bg-neutral-900/40 border border-neutral-800 rounded-sm flex items-center justify-between text-xs text-neutral-300 animate-fade-in font-mono">
              <div className="flex items-center space-x-3">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>Eco Mode Activated. Heavy auto-played video textures and extra media caches are disabled for maximum load velocity.</span>
              </div>
              <button 
                onClick={() => setLowBandwidthMode(false)}
                className="text-[10px] text-white underline tracking-widest uppercase hover:opacity-80"
              >
                Disable
              </button>
            </div>
          )}

          {/* 4. Project Grid: Edge-to-Edge Fluid Grid Design */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full gap-[1px] bg-white/10 border-y border-white/10">
            {filteredProjects.map((project, idx) => {
              const isHovered = hoveredProjectId === project.id;

              return (
                <div 
                  key={project.id}
                  id={`project-card-${project.id}`}
                  className="group relative flex flex-col justify-between cursor-pointer bg-[#0a0a0a] transition-all duration-300"
                  onClick={() => {
                    setSelectedProject(project);
                    setActiveMediaTab('still');
                  }}
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => {
                    setHoveredProjectId(null);
                    setPlayingVideoId(null);
                  }}
                >
                  <div className="flex flex-col w-full">
                    {/* Media Wrapper Frame with 3D tilt interaction */}
                    <div 
                      className="relative w-full aspect-square sm:aspect-[4/5] xl:aspect-[3/4] overflow-hidden bg-[#0d0d0d] media-card"
                      onMouseMove={handleMouseMove3D}
                      onMouseLeave={handleMouseLeave3D}
                    >
                      
                      {/* Incremental Numbering Index */}
                      <div className="absolute top-4 left-4 z-20 mix-blend-difference font-mono text-[10px] tracking-widest text-neutral-400 bg-black/40 px-2 py-1 rounded-sm border border-white/10 backdrop-blur-sm">
                        [0{idx + 1}]
                      </div>

                      {/* Category Overlay Tag */}
                      <div className="absolute top-4 right-4 z-20 mix-blend-difference font-mono text-[9px] uppercase tracking-widest text-[#999] bg-black/45 px-2.5 py-1 rounded-sm border border-white/10 backdrop-blur-sm">
                        {project.category}
                      </div>

                      {/* Hover trigger loop indicator */}
                      {project.videoLoopUrl && !lowBandwidthMode && (
                        <div className="absolute bottom-4 right-4 z-20 mix-blend-difference pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-[8px] tracking-widest text-neutral-400 bg-black/60 px-2 py-1 rounded-sm border border-white/5">
                          HOVER FOR REEL
                        </div>
                      )}

                      {/* STILL IMAGE PREVIEW (No zoom transition scale flickering) */}
                      <ProgressiveImage 
                        src={project.thumbnail} 
                        alt={project.title} 
                        className="h-full w-full object-cover transition-opacity duration-300 ease-in-out opacity-100"
                      />

                      {/* SILENT VIDEO LOOP CONTROLLER (Plays immediately on Hover, High-Fidelity Only, with safety playback listeners) */}
                      {project.videoLoopUrl && !lowBandwidthMode && (
                        <div className={`absolute inset-0 w-full h-full transition-opacity duration-300 ease-in-out pointer-events-none ${
                          isHovered && playingVideoId === project.id ? 'opacity-100' : 'opacity-0'
                        }`}>
                          <video
                            src={project.videoLoopUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            referrerPolicy="no-referrer"
                            onPlaying={() => setPlayingVideoId(project.id)}
                            onLoadedData={() => setPlayingVideoId(project.id)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      {/* Decorative Vignette Shadow Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                    </div>

                    {/* Card Descriptive Info Block inside cells with padding */}
                    <div className="flex items-start justify-between p-6 bg-[#0a0a0a] group-hover:bg-neutral-900/[0.15] transition-colors duration-300">
                      <div className="space-y-1.5 text-left">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm md:text-base font-semibold tracking-wider text-white group-hover:text-blue-400 transition-all duration-300 uppercase font-sans">
                            {project.title}
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {project.software.slice(0, 3).map((soft) => (
                            <span key={soft} className="font-sans font-medium text-[9px] tracking-wide text-[#888888] bg-white/[0.02] px-2 py-0.5 border border-white/[0.05] rounded-sm">
                              {soft}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="font-mono text-xs text-[#888888] font-light">{project.year}</span>
                        <span className="text-[10px] text-neutral-500 flex items-center mt-2.5 font-sans font-semibold tracking-wider group-hover:text-white transition-colors uppercase">
                          VIEW BRIEF <ArrowUpRight size={11} className="ml-0.5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>        {/* 3. About / Profile Section */}
        <section id="about" className="py-16 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start px-6 md:px-10">
          <div className="md:col-span-4">
            <div className="text-[10px] uppercase tracking-ultra-wide text-blue-500 font-bold mb-1.5">PROFILE</div>
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-white uppercase font-sans">ABOUT</h2>
          </div>
          {/* Shift content to start at col 6, spanning 7 columns, moving it more to the right */}
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-neutral-400 font-light text-left">
            <p className="text-xs sm:text-sm md:text-base leading-relaxed max-w-xl">
              Hikumo is a freelance 3D artist and animator based in <span className="text-neutral-300 hover:text-blue-500 transition-colors duration-300 italic cursor-pointer relative group pb-0.5">Antananarivo, Madagascar</span>, working across product animation, motion design, and visual production.
            </p>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed max-w-xl">
              Main tools include <span className="text-white hover:text-blue-500 cursor-pointer transition-colors duration-300">Blender</span> and <span className="text-white hover:text-blue-500 cursor-pointer transition-colors duration-300">After Effects</span>, along with <span className="text-white hover:text-blue-500 cursor-pointer transition-colors duration-300">Cycles</span> and <span className="text-white hover:text-blue-500 cursor-pointer transition-colors duration-300">Octane</span>.
            </p>
            
            <div className="flex flex-wrap gap-2 pt-2">
              {['Blender', 'Cycles', 'After Effects', 'Octane'].map((skill) => (
                <span key={skill} className="font-sans font-semibold text-[9px] uppercase tracking-wider text-neutral-300 bg-white/[0.01] border border-white/10 px-3.5 py-1.5 rounded-sm hover:border-blue-500/40 hover:text-blue-400 transition-all duration-300 cursor-pointer">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* 4. Footer: Links & Signature */}
      <footer className="border-t border-white/10 bg-[#080808] py-12 px-6 md:px-10 mt-auto">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] text-[#888]">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-extrabold text-white tracking-tightest leading-none uppercase text-base">HIKUMO MOTION</span>
            <span className="mt-2 text-[10px] text-[#555] tracking-widest">© Hikumo Motion</span>
          </div>

          {/* Social Links with Elegant underlines */}
          <div className="flex flex-wrap items-center justify-center gap-8 font-sans">
            <button 
              onClick={copyEmailAddress}
              className="hover-underline inline-flex items-center space-x-1 focus:outline-none text-[10px] uppercase tracking-ultra-wide text-[#888] hover:text-white cursor-pointer"
            >
              <Mail size={11} />
              <span>{copiedEmail ? "EMAIL COPIED" : "EMAIL"}</span>
            </button>
            <a 
              href="https://www.instagram.com/hikumo.mov/" 
              target="_blank" 
              rel="noreferrer" 
              className="hover-underline inline-flex items-center space-x-1 text-[10px] uppercase tracking-ultra-wide text-[#888] hover:text-white"
            >
              <Instagram size={11} />
              <span>INSTAGRAM</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/hikumo-motion" 
              target="_blank" 
              rel="noreferrer" 
              className="hover-underline inline-flex items-center space-x-1 text-[10px] uppercase tracking-ultra-wide text-[#888] hover:text-white"
            >
              <Linkedin size={11} />
              <span>LINKEDIN</span>
            </a>
            <a 
              href="https://www.behance.net/hikumo" 
              target="_blank" 
              rel="noreferrer" 
              className="hover-underline inline-flex items-center space-x-1 text-[10px] uppercase tracking-ultra-wide text-[#888] hover:text-white"
            >
              <span className="font-bold text-[7px] bg-neutral-800 px-1 py-0.5 rounded-sm text-white inline-block">Bē</span>
              <span>BEHANCE</span>
            </a>
          </div>

          <div className="text-[10px] uppercase tracking-wider text-[#666] text-right">
            <p>Based in Antananarivo, Madagascar</p>
          </div>

        </div>
      </footer>

      {/* 8. Full-screen Immersive Lightbox Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-8 animate-fade-in transition-all duration-300"
          onClick={() => setSelectedProject(null)}
        >
          {/* Inner Dialog Container */}
          <div 
            className="w-full max-w-6xl bg-[#090909] border border-white/10 rounded-sm overflow-hidden flex flex-col md:grid md:grid-cols-12 max-h-[90vh] md:max-h-[85vh] animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Left Frame: Media Panel (Takes 7/12 column grids) */}
            <div className="relative md:col-span-7 bg-black flex flex-col border-b md:border-b-0 md:border-r border-white/10 h-[40vh] sm:h-[50vh] md:h-auto overflow-hidden">
              
              {/* Media Switcher Buttons */}
              <div className="absolute top-4 left-4 z-30 flex space-x-2">
                <button
                  onClick={() => setActiveMediaTab('still')}
                  className={`px-3 py-1 font-mono text-[10px] tracking-wider uppercase rounded-sm border cursor-pointer hover:bg-neutral-900 ${
                    activeMediaTab === 'still' 
                      ? 'bg-white text-black border-white' 
                      : 'border-white/10 text-neutral-400 bg-black/40'
                  }`}
                >
                  STILL FRAME
                </button>
                {selectedProject.videoUrl && (
                  <button
                    onClick={() => setActiveMediaTab('video')}
                    className={`px-3 py-1 font-mono text-[10px] tracking-wider uppercase rounded-sm border cursor-pointer hover:bg-neutral-900 ${
                      activeMediaTab === 'video' 
                        ? 'bg-white text-black border-white' 
                        : 'border-white/10 text-neutral-400 bg-black/40'
                    }`}
                  >
                    CINEMATIC FILM
                  </button>
                )}
              </div>

              {/* Close Icon for mobile */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 p-1.5 bg-black/60 rounded-sm border border-white/10 text-white hover:bg-white/10 transition-colors md:hidden cursor-pointer"
                title="Close Lightbox"
              >
                <X size={16} />
              </button>

              {/* Still Frame Image Display */}
              {activeMediaTab === 'still' && (
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <ProgressiveImage 
                    src={selectedProject.highRes} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-contain max-h-[35vh] sm:max-h-[45vh] md:max-h-[75vh]"
                  />
                </div>
              )}

              {/* Iframe Cinematic Video (Vimeo / YouTube Embed player with clean parameters) */}
              {activeMediaTab === 'video' && selectedProject.videoUrl && (
                <div className="relative w-full h-full bg-neutral-950 flex items-center justify-center select-none overflow-hidden">
                  <iframe
                    src={`${selectedProject.videoUrl}?autoplay=1&muted=1&background=1&loop=1&byline=0&portrait=0&title=0`}
                    title="Vimeo Preview Frame"
                    className="absolute inset-0 w-full h-full pointer-events-auto border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {/* Low Bandwidth Flag Overlay */}
              {lowBandwidthMode && (
                <div className="absolute bottom-4 left-4 z-20 font-mono text-[9px] text-[#ffdd88] bg-black/60 px-2.5 py-1 border border-[#ffdd88]/20 rounded-sm">
                  Video play quality might be restricted to conserve hosting data usage.
                </div>
              )}

              {/* Project Title Watermark */}
              <div className="absolute bottom-4 right-4 z-10 font-mono text-[10px] tracking-widest text-[#555555]">
                {selectedProject.id.toUpperCase()} // HIKUMO.RENDER
              </div>
            </div>

            {/* Right Frame: Project specifications & Details (Takes 5/12 column grids) */}
            <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full space-y-8 bg-[#090909] hide-scrollbar">
              
              <div className="space-y-6">
                
                {/* Header title metadata */}
                <div className="flex items-start justify-between border-b border-white/5 pb-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] tracking-widest text-neutral-500 uppercase">{selectedProject.category} INDEX</span>
                    <h3 className="text-xl font-bold text-white tracking-widest uppercase">{selectedProject.title}</h3>
                  </div>
                  
                  {/* Close button for larger screens */}
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="hidden md:block p-1 bg-white/[0.02] hover:bg-white/[0.1] text-white border border-white/10 rounded-sm transition-all cursor-pointer"
                    title="Close"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Substantive summary paragraph */}
                <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-light">
                  {selectedProject.description}
                </p>

                {/* Micro tech specs details list */}
                <div className="space-y-3 font-mono text-[11px] pt-4 border-t border-white/5">
                  <div className="flex justify-between border-b border-white/[0.03] pb-1.5">
                    <span className="text-neutral-500 uppercase">Client</span>
                    <span className="text-neutral-300">{selectedProject.client}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.03] pb-1.5">
                    <span className="text-neutral-500 uppercase">Role</span>
                    <span className="text-neutral-300">{selectedProject.role}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.03] pb-1.5">
                    <span className="text-neutral-500 uppercase">Year</span>
                    <span className="text-neutral-300">{selectedProject.year}</span>
                  </div>
                  <div className="space-y-1 pt-1.5">
                    <span className="text-neutral-500 uppercase block">Engine Stack</span>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {selectedProject.software.map((soft) => (
                        <span key={soft} className="text-[9px] text-neutral-300 bg-white/[0.02] border border-white/[0.05] px-2 py-0.5 rounded-sm">
                          {soft}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* In depth detail points bullet breakdown */}
                <div className="space-y-3 pt-4">
                  <span className="font-mono text-[10px] tracking-wider text-neutral-400 block">PROJECT DEPLOYMENT DETAILS</span>
                  <ul className="space-y-2 text-xs text-neutral-400 font-light pl-4 list-disc">
                    {selectedProject.details.map((detail, dIdx) => (
                      <li key={dIdx} className="leading-relaxed">{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Elegant Mail Booking Trigger */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <button 
                  onClick={() => {
                    copyEmailAddress();
                  }}
                  className="w-full text-center py-3 bg-blue-600 text-white text-xs tracking-wider uppercase font-mono hover:bg-blue-500 transition-colors block rounded-sm cursor-pointer"
                >
                  {copiedEmail ? "EMAIL COPIED" : "COPY CONTACT EMAIL"}
                </button>
                <span className="text-[9px] text-neutral-500 block text-center font-mono uppercase">
                  Based in Antananarivo, Madagascar
                </span>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
