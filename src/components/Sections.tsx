import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { data } from '../data';
import { TerminalPrompt, BlinkingCursor, TerminalWindow } from './TerminalUI';
import { Folder, FileText, CheckCircle, ExternalLink, Github, Send } from 'lucide-react';

/* ---------------- HERO SECTION ---------------- */
export const HeroSection = () => {
  return (
    <section id="home" className="h-full">
      <TerminalWindow title="terminal — ~" delay={0.1}>
        <div className="mb-4">
          <TerminalPrompt command="whoami" />
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#1a1a1a] border border-[#00ff41] flex items-center justify-center text-3xl sm:text-4xl shrink-0">
              {data.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white">{data.name}</h1>
              <p className="text-xs sm:text-sm text-[#00f3ff]">{data.roles[0]}</p>
              <p className="text-xs text-[#666] mt-1">Loc: Earth, Sol System</p>
            </div>
          </div>
          
          <div className="text-xs space-y-2 mt-4 font-mono">
            <p><span className="text-[#666]">STATUS:</span> <span className="text-[#27c93f]">{data.status}</span></p>
            <p><span className="text-[#666]">OS:</span> <span className="text-white">Arch Linux / Neovim</span></p>
            <p><span className="text-[#666]">BIO:</span> Building the future of neural interfaces and high-scale systems. Specialized in Rust and TypeScript.</p>
          </div>

          <div className="mt-8 pt-4 border-t border-[#333] flex justify-between items-center text-xs">
            <div className="flex space-x-3 text-[#00ff41]">
              {Object.entries(data.socials).map(([net, link]) => (
                 <a key={net} href={`https://${link}`} target="_blank" rel="noreferrer" className="hover:text-white uppercase">
                   {net.substring(0, 2)}
                 </a>
              ))}
            </div>
            <button className="bg-[#00ff41] text-black px-3 py-1 font-bold rounded uppercase">
              Download_CV
            </button>
          </div>
        </div>
      </TerminalWindow>
    </section>
  );
};

/* ---------------- EXPERIENCE SECTION ---------------- */
export const ExperienceSection = () => {
  return (
    <section id="experience" className="h-full">
       <TerminalWindow title="system/experience.log" delay={0.2}>
         <div className="space-y-4 pt-1">
          {data.experience.map((exp, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              key={exp.id} 
              className={`mb-4 border-l-2 border-[#333] pl-4 relative ${i === data.experience.length - 1 ? 'opacity-70' : ''}`}
            >
              <div className={`absolute -left-[5px] top-0 w-2 h-2 rounded-full ${i === 0 ? 'bg-[#00ff41]' : 'bg-[#333]'}`}></div>
              <div className="flex flex-col sm:flex-row sm:justify-between items-start mb-1 gap-1">
                <h3 className="text-white font-bold text-xs sm:text-sm uppercase leading-tight">
                  {exp.role} @ {exp.company}
                </h3>
                <span className="text-[#00f3ff] text-[10px] sm:text-xs shrink-0">{exp.duration}</span>
              </div>
              <p className="text-[#666] italic mb-2 text-xs line-clamp-1 sm:line-clamp-none">{exp.achievements[0]}</p>
              {i === 0 && (
                <ul className="space-y-1 text-xs">
                  {exp.achievements.slice(1).map((ach, j) => (
                    <li key={j} className="flex text-[#00ff41]">
                      <span className="mr-2">&gt;</span>
                      <span className="text-gray-300">{ach}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
         </div>
       </TerminalWindow>
    </section>
  );
};


/* ---------------- EDUCATION & CERTS ---------------- */
export const EducationSection = () => {
  return (
    <section id="education" className="h-full">
      <TerminalWindow title="tree edu/" delay={0.3}>
        <TerminalPrompt command="tree ./edu" />
        <div className="mt-2 text-xs sm:text-[11px] font-mono leading-relaxed space-y-1">
          <div><span className="text-white font-bold">. education/</span></div>
          {data.education.map((edu, i) => (
            <div key={edu.id}>
              <div><span className="text-[#666]">├──</span> <span className="text-white font-bold uppercase">{edu.degree}</span></div>
              <div><span className="text-[#666]">│&nbsp;&nbsp;&nbsp;└──</span> {edu.university} <span className="text-[#00f3ff]">[{edu.year}]</span></div>
            </div>
          ))}
          <div className="mt-2"><span className="text-[#666]">└──</span> <span className="text-white font-bold uppercase">CERTIFICATIONS/</span></div>
            {data.certifications.map(cert => (
              <div key={cert.id}><span className="text-[#666]">&nbsp;&nbsp;&nbsp;&nbsp;├──</span> {cert.name}</div>
            ))}
        </div>
      </TerminalWindow>
    </section>
  );
};

/* ---------------- PROJECTS SECTION ---------------- */
export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = React.useState<string | null>(null);

  return (
    <section id="projects" className="h-full">
      <TerminalWindow title="projects --featured" delay={0.4}>
        <TerminalPrompt command="projects --featured" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
          {data.projects.map((proj, i) => (
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              key={proj.id}
              onClick={() => setSelectedProject(proj.id)}
              className="text-left border border-[#333] p-2 bg-[#1a1a1a] hover:border-[#00ff41] transition-all group flex flex-col justify-between"
            >
              <div>
                <h4 className="text-[10px] sm:text-xs text-white font-bold mb-1 underline uppercase group-hover:text-[#00ff41] transition-colors">{proj.name}</h4>
                <p className="text-[9px] sm:text-[10px] text-[#666] line-clamp-2 leading-snug">{proj.description}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg h-96"
              >
                {data.projects.map(proj => proj.id === selectedProject && (
                  <TerminalWindow key={proj.id} title={`./${proj.name}.exe`}>
                    <div className="space-y-4">
                      <div className="text-lg font-bold text-white mb-2 uppercase">{proj.name}</div>
                      <p className="text-[#666] text-sm leading-relaxed">{proj.description}</p>
                      
                      <div className="py-4">
                        <div className="text-[#666] text-xs mb-2 uppercase">DEPENDENCIES:</div>
                        <div className="flex flex-wrap gap-2">
                          {proj.techStack.map(tech => (
                            <span key={tech} className="bg-[#1a1a1a] text-[#00f3ff] px-2 py-1 rounded text-[10px] border border-[#333]">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-[#333] pt-4 flex space-x-3">
                        {proj.githubUrl && (
                          <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="flex items-center text-[10px] bg-white text-black px-3 py-1.5 rounded hover:bg-gray-200 transition-colors uppercase font-bold">
                            Source Code
                          </a>
                        )}
                        {proj.liveUrl && (
                          <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="flex items-center text-[10px] border border-[#00ff41] text-[#00ff41] px-3 py-1.5 rounded hover:bg-[#00ff41]/10 transition-colors uppercase font-bold">
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </TerminalWindow>
                ))}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </TerminalWindow>
    </section>
  );
};

/* ---------------- SKILLS SECTION ---------------- */
export const SkillsSection = () => {
  // Use a subset of skills for the Bento widget, representing the top stats
  const topSkills = [
    { name: 'PYTHON / RUST', level: 95 },
    { name: 'TYPESCRIPT / REACT', level: 88 },
    { name: 'DOCKER / K8S', level: 82 },
    { name: 'PYTORCH / TENSORFLOW', level: 75 },
    { name: 'POSTGRES / REDIS', level: 90 },
  ];

  return (
    <section id="skills" className="h-full">
      <TerminalWindow title="skills.sys" delay={0.5}>
        <TerminalPrompt command="ls skills/" />
        <div className="space-y-3 mt-2">
          {topSkills.map((skill, j) => (
            <div key={skill.name} className="text-[10px] sm:text-xs">
              <div className="flex justify-between mb-1">
                <span className="text-[#00f3ff] font-bold">{skill.name}</span>
                <span className="text-[#666]">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-[#1a1a1a] w-full rounded-full overflow-hidden mt-0.5">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: j * 0.1 }}
                  className="h-full bg-[#00ff41]"
                />
              </div>
            </div>
          ))}
        </div>
      </TerminalWindow>
    </section>
  );
};

/* ---------------- CONTACT SECTION ---------------- */
export const ContactSection = () => {
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="h-full">
      <TerminalWindow title="./contact.sh" delay={0.6}>
        <TerminalPrompt command="send-message" />
        
        {status === 'sent' ? (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="mt-6 p-4 border border-[#00ff41] text-[#00ff41] bg-[#00ff41]/5 flex items-center text-xs"
          >
            <CheckCircle className="w-4 h-4 mr-3 shrink-0" />
            <span>Message payload transmitted successfully. Connection closed.</span>
          </motion.div>
        ) : (
          <form className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="text-[#666] text-[10px] mb-1">NAME:</label>
              <input required type="text" className="bg-[#1a1a1a] border border-[#333] text-white px-2 py-1.5 focus:outline-none focus:border-[#00ff41] focus:ring-1 focus:ring-[#00ff41] text-xs transition-colors rounded" />
            </div>
            <div className="flex flex-col">
              <label className="text-[#666] text-[10px] mb-1">EMAIL:</label>
              <input required type="email" className="bg-[#1a1a1a] border border-[#333] text-white px-2 py-1.5 focus:outline-none focus:border-[#00ff41] focus:ring-1 focus:ring-[#00ff41] text-xs transition-colors rounded" />
            </div>
            <div className="flex flex-col sm:col-span-2">
              <label className="text-[#666] text-[10px] mb-1">MESSAGE:</label>
              <textarea required rows={3} className="bg-[#1a1a1a] border border-[#333] text-white px-2 py-1.5 focus:outline-none focus:border-[#00ff41] focus:ring-1 focus:ring-[#00ff41] text-xs transition-colors resize-none rounded" />
            </div>
            <div className="sm:col-span-2 pt-1 flex justify-end">
              <button 
                type="submit" 
                disabled={status === 'sending'}
                className="flex items-center px-4 py-1.5 bg-[#00ff41] text-black text-xs font-bold hover:bg-[#27c93f] transition-colors disabled:opacity-50 rounded uppercase"
              >
                {status === 'sending' ? (
                  <><span className="animate-pulse mr-2">Transmitting</span>...</>
                ) : (
                  <>Execute</>
                )}
              </button>
            </div>
          </form>
        )}
      </TerminalWindow>
    </section>
  );
};

/* ---------------- MICROLEARNING SECTION ---------------- */
export const MicrolearningSection = () => {
  return (
    <section id="microlearning" className="h-full">
      <TerminalWindow title="micro_courses.json" delay={0.45}>
        <TerminalPrompt command="cat microlearning.json" />
        <div className="mt-2 space-y-2 overflow-y-auto pr-1">
          {data.microlearning.map((ml, i) => (
             <div key={ml.id} className="text-xs border border-[#333] p-2 rounded bg-[#111] hover:border-[#00ff41] transition-colors flex justify-between items-center group">
               <div>
                 <div className="text-[#00f3ff] font-bold group-hover:text-white transition-colors">{ml.course}</div>
                 <div className="text-[#666] text-[10px] uppercase">{ml.platform}</div>
               </div>
               <div className="text-white bg-[#1a1a1a] px-2 py-1 rounded text-[10px] border border-[#333] group-hover:bg-[#333] transition-colors">{ml.date}</div>
             </div>
          ))}
        </div>
      </TerminalWindow>
    </section>
  );
};

