import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { data } from '../data';
import { TerminalWindow } from './TerminalUI';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<{ text: React.ReactNode, isCommand?: boolean }[]>([
    { text: 'Type "help" to view available commands.' }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [output]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    setOutput(prev => [...prev, { text: `$ ${cmd}`, isCommand: true }]);
    
    if (!trimmed) return;

    switch (trimmed) {
      case 'help':
        setOutput(prev => [...prev, { text: (
          <div className="pl-4">
            <div className="grid grid-cols-2 gap-2 max-w-sm">
              <span className="text-white">help</span><span>Show this message</span>
              <span className="text-white">about</span><span>Navigate to Hero</span>
              <span className="text-white">experience</span><span>Navigate to Experience</span>
              <span className="text-white">projects</span><span>Navigate to Projects</span>
              <span className="text-white">skills</span><span>Navigate to Skills</span>
              <span className="text-white">microlearning</span><span>Navigate to Microlearning</span>
              <span className="text-white">contact</span><span>Navigate to Contact</span>
              <span className="text-white">clear</span><span>Clear terminal output</span>
              <span className="text-white">exit</span><span>Close terminal</span>
            </div>
          </div>
        )}]);
        break;
      case 'clear':
        setOutput([]);
        break;
      case 'exit':
      case 'quit':
      case 'q':
        onClose();
        break;
      case 'about':
      case 'home':
        onNavigate('home');
        setOutput(prev => [...prev, { text: 'Navigating to home...' }]);
        setTimeout(onClose, 800);
        break;
      case 'experience':
      case 'projects':
      case 'skills':
      case 'microlearning':
      case 'contact':
      case 'education':
      case 'certifications':
        onNavigate(trimmed);
        setOutput(prev => [...prev, { text: `Navigating to ${trimmed}...` }]);
        setTimeout(onClose, 800);
        break;
      case 'sudo rm -rf /':
        setOutput(prev => [...prev, { text: 'Permission denied. Nice try.' }]);
        break;
      case 'whoami':
        setOutput(prev => [...prev, { text: `guest@${data.name.split(' ')[0].toLowerCase()}-os` }]);
        break;
      default:
        setOutput(prev => [...prev, { text: `Command not found: ${trimmed}. Type "help" for a list of commands.` }]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-3xl max-h-[80vh] flex flex-col shadow-2xl shadow-green-900/20"
        onClick={e => e.stopPropagation()}
      >
        <TerminalWindow title="bash — Command Palette" className="h-[60vh] flex flex-col">
          <div className="flex-1 overflow-y-auto font-mono text-sm sm:text-base pr-2 mb-4 space-y-2">
            {output.map((line, i) => (
              <div key={i} className={line.isCommand ? 'text-gray-400 mt-4' : 'text-[#00ff41]'}>
                {line.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="flex items-center space-x-2 font-mono border-t border-[#333] pt-4">
            <span className="text-green-500">➜</span>
            <span className="text-cyan-500">~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0"
              placeholder="Type a command..."
              autoFocus
            />
          </div>
        </TerminalWindow>
      </motion.div>
    </div>
  );
};
