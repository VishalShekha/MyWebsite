import React from 'react';
import { motion } from 'motion/react';

export const BlinkingCursor = () => (
  <motion.span
    animate={{ opacity: [1, 0] }}
    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
    className="inline-block w-2 h-4 bg-[#00ff41] ml-1 align-middle"
  />
);

export const TerminalPrompt = ({ command, path = "~", showCursor = false, delay = 0 }: { command: string, path?: string, showCursor?: boolean, delay?: number }) => (
  <div className="flex flex-wrap items-center text-xs sm:text-sm mb-3 font-mono">
    <span className="text-[#00f3ff] font-bold mr-2">&gt; {command}</span>
    {showCursor && <BlinkingCursor />}
  </div>
);

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({ title, children, className = "", delay = 0 }) => {
  return (
    // <motion.div
    //   initial={{ opacity: 0, y: 15 }}
    //   animate={{ opacity: 1, y: 0 }}
    //   transition={{ delay, duration: 0.4 }}
    //   className={`border border-[#333] bg-[#0d0d0d] rounded flex flex-col overflow-hidden h-full shadow-lg ${className}`}
    // >
      /* Title bar */
      /* <div className="flex items-center px-3 py-2 bg-[#1a1a1a] border-b border-[#333] shrink-0">
        <div className="flex space-x-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
        </div>
        <div className="text-[10px] text-[#666] uppercase tracking-widest font-mono flex-1 ml-4 select-none">
          {title}
        </div>
      </div> */
      
    
      <div className="p-1 flex-1 overflow-y-auto text-[#00ff41] font-mono no-scrollbar">
        {children}
      </div>
    /* </motion.div> */
  );
};

