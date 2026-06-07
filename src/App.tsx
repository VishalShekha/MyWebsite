import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { 
  HeroSection, 
  ExperienceSection, 
  EducationSection,
  ProjectsSection,
  SkillsSection,
  ContactSection,
  MicrolearningSection
} from './components/Sections';
import { DynamicBackground } from './components/DynamicBackground';

export default function App() {
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  // Handle Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update active tab on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'education', 'projects', 'skills', 'contact'];
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= (el.offsetTop - 150)) {
          current = section;
        }
      }
      if (current && current !== activeTab) {
        setActiveTab(current);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTab]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 60, // Account for sticky navbar
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { id: 'home', ext: 'sh' },
    { id: 'experience', ext: 'log' },
    { id: 'education', ext: 'fs' },
    { id: 'projects', ext: 'dir' },
    { id: 'skills', ext: 'sys' },
    { id: 'microlearning', ext: 'json' },
    { id: 'contact', ext: 'cmd' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#00ff41] font-mono relative overflow-x-hidden flex flex-col">
      <DynamicBackground />

      {/* Terminal Header Tabs */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#141414] border-b border-[#333] shadow-md h-12 flex items-center px-4 space-x-1">
        <div className="flex items-center mr-6 shrink-0">
          <span className="text-[#00ff41] font-bold">DEV_TERMINAL</span>
          <span className="text-xs text-[#666] ml-2 font-mono hidden sm:inline">v3.0.4</span>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-end space-x-1 h-full pt-2 flex-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`px-4 py-2 h-full text-xs flex items-center whitespace-nowrap transition-colors
                ${activeTab === item.id 
                  ? 'bg-[#0d0d0d] border-t-2 border-[#00ff41] -mb-[1px] text-white z-10 relative' 
                  : 'text-[#666] hover:text-[#00ff41] border-t-2 border-transparent relative'}
              `}
            >
              {item.id.charAt(0).toUpperCase() + item.id.slice(1)}.{item.ext}
            </button>
          ))}
        </nav>

        {/* Command Palette Trigger */}
        <div className="hidden sm:flex items-center ml-4 shrink-0">
          <button 
            onClick={() => setCmdPaletteOpen(true)}
            className="text-xs flex items-center text-gray-400 hover:text-white transition-all"
          >
            <span className="text-[#00ff41] mr-1">CTRL+K</span>
            FOR CMDS
          </button>
        </div>
      </header>

      {/* Main Content Area - Bento Grid */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto p-3 sm:p-4 mt-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 auto-rows-auto lg:auto-rows-[minmax(0,1fr)] gap-3">
          <div className="lg:col-span-4 lg:row-span-3 min-h-[300px]">
            <HeroSection />
          </div>
          <div className="lg:col-span-8 lg:row-span-4 min-h-[400px]">
            <ExperienceSection />
          </div>
          <div className="lg:col-span-4 lg:row-span-3 min-h-[300px]">
            <SkillsSection />
          </div>
          <div className="lg:col-span-4 lg:row-span-2 min-h-[250px]">
            <EducationSection />
          </div>
          <div className="lg:col-span-4 lg:row-span-2 min-h-[250px]">
            <ProjectsSection />
          </div>
          <div className="lg:col-span-4 lg:row-span-2 min-h-[250px]">
            <MicrolearningSection />
          </div>
          <div className="lg:col-span-8 lg:row-span-2 min-h-[300px]">
            <ContactSection />
          </div>
        </div>
      </main>

      {/* Floating Action Button (Mobile Command Palette) */}
      <button 
        onClick={() => setCmdPaletteOpen(true)}
        className="fixed sm:hidden bottom-16 right-4 w-12 h-12 bg-[#00ff41] text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,255,65,0.4)] z-40"
      >
        <Terminal className="w-5 h-5" />
      </button>

      {/* Footer */}
      <footer className="relative z-10 h-10 bg-[#0d0d0d] border-t border-[#333] flex items-center px-4 justify-between font-mono text-[10px] sm:text-xs">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <span className="text-[#666] mr-2">USER@PORTFOLIO:~$</span>
            <span className="text-white italic hidden sm:inline">ls -la /var/www/</span>
            <span className="inline-block w-2 h-3 bg-[#00ff41] ml-1 align-middle animate-pulse"></span>
          </div>
        </div>
        <div className="flex items-center space-x-4 sm:space-x-6">
          <div className="hidden sm:flex items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#27c93f] animate-pulse mr-2"></div>
            <span className="text-[#666]">UPTIME: {new Date().toLocaleTimeString('en-US', { hour12: false })}</span>
          </div>
          <div className="text-[#666]">UTF-8</div>
        </div>
      </footer>

      {/* Global Modals */}
      <CommandPalette 
        isOpen={cmdPaletteOpen} 
        onClose={() => setCmdPaletteOpen(false)} 
        onNavigate={scrollToSection}
      />
    </div>
  );
}

