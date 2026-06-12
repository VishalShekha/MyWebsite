// WindowManager.tsx  — drop-in replacement for the layout layer
import React, { useState, useRef, useCallback, useEffect } from "react";
import { Terminal, Minus, Maximize2, X, TerminalSquare } from "lucide-react";
import {
  HeroSection,
  ExperienceSection,
  EducationSection,
  ProjectsSection,
  SkillsSection,
  ContactSection,
  MicrolearningSection,
} from "./components/Sections";
import { CommandPalette } from "./components/CommandPalette";
import { DynamicBackground } from "./components/DynamicBackground";

// ─── Types ────────────────────────────────────────────────────────────────────

type WinState = "normal" | "minimized" | "maximized";

interface WinDef {
  id: string;
  title: string;
  ext: string;
  content: React.ReactNode;
  defaultW: number;
  defaultH: number;
  defaultX: number;
  defaultY: number;
}

interface WinInstance extends WinDef {
  x: number;
  y: number;
  w: number;
  h: number;
  state: WinState;
  zIndex: number;
}

// ─── Window component ─────────────────────────────────────────────────────────

interface WindowProps {
  win: WinInstance;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onClose: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  onResize: (id: string, w: number, h: number, x: number, y: number) => void;
}

const MIN_W = 280;
const MIN_H = 180;
const HEADER_H = 10; // nav bar height

function AppWindow({
  win,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  onMove,
  onResize,
}: WindowProps) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
    origX: number;
    origY: number;
    dir: string;
  } | null>(null);

  const isMaximized = win.state === "maximized";

  // ── Drag ──────────────────────────────────────────────────────────────────
  const onTitleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isMaximized) return;
      e.preventDefault();
      onFocus(win.id);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: win.x,
        origY: win.y,
      };

      const handleMouseMove = (me: MouseEvent) => {
        if (!dragRef.current) return;
        const nx = dragRef.current.origX + me.clientX - dragRef.current.startX;
        const ny = Math.max(
          HEADER_H,
          dragRef.current.origY + me.clientY - dragRef.current.startY,
        );
        onMove(win.id, nx, ny); // ← onMove is now unambiguous
      };
      const handleMouseUp = () => {
        dragRef.current = null;
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [win.id, win.x, win.y, isMaximized, onFocus, onMove],
  );

  // ── Resize ────────────────────────────────────────────────────────────────
  const onResizeMouseDown = useCallback(
    (e: React.MouseEvent, dir: string) => {
      if (isMaximized) return;
      e.preventDefault();
      e.stopPropagation();
      onFocus(win.id);
      resizeRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origW: win.w,
        origH: win.h,
        origX: win.x,
        origY: win.y,
        dir,
      };

      const onMove = (me: MouseEvent) => {
        if (!resizeRef.current) return;
        const { startX, startY, origW, origH, origX, origY, dir } =
          resizeRef.current;
        const dx = me.clientX - startX;
        const dy = me.clientY - startY;
        let nw = origW,
          nh = origH,
          nx = origX,
          ny = origY;

        if (dir.includes("e")) nw = Math.max(MIN_W, origW + dx);
        if (dir.includes("s")) nh = Math.max(MIN_H, origH + dy);
        if (dir.includes("w")) {
          nw = Math.max(MIN_W, origW - dx);
          nx = origX + (origW - nw);
        }
        if (dir.includes("n")) {
          nh = Math.max(MIN_H, origH - dy);
          ny = Math.max(HEADER_H, origY + (origH - nh));
        }

        onResize(win.id, nw, nh, nx, ny);
      };
      const onUp = () => {
        resizeRef.current = null;
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    },
    [win.id, win.w, win.h, win.x, win.y, isMaximized, onFocus, onResize],
  );

  const style: React.CSSProperties = isMaximized
    ? {
        left: 0,
        top: HEADER_H,
        width: "100vw",
        height: `calc(100vh - ${HEADER_H}px - 40px)`,
        zIndex: win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.zIndex,
      };

  const resizeDirs = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];
  const cursorMap: Record<string, string> = {
    n: "n-resize",
    s: "s-resize",
    e: "e-resize",
    w: "w-resize",
    ne: "ne-resize",
    nw: "nw-resize",
    se: "se-resize",
    sw: "sw-resize",
  };

  return (
    <div
      className="absolute flex flex-col border border-[#333] bg-[#0d0d0d] rounded-sm overflow-hidden"
      style={style}
      onMouseDown={() => onFocus(win.id)}
    >
      {/* Resize handles */}
      {!isMaximized &&
        resizeDirs.map((dir) => {
          const isCorner = dir.length === 2;
          const s: React.CSSProperties = {
            position: "absolute",
            zIndex: 10,
            cursor: cursorMap[dir],
            ...(dir.includes("n") ? { top: 0 } : {}),
            ...(dir.includes("s") ? { bottom: 0 } : {}),
            ...(dir.includes("e") ? { right: 0 } : {}),
            ...(dir.includes("w") ? { left: 0 } : {}),
            ...(isCorner
              ? { width: 12, height: 12 }
              : dir === "n" || dir === "s"
                ? { left: 8, right: 8, height: 4 }
                : { top: 8, bottom: 8, width: 4 }),
          };
          return (
            <div
              key={dir}
              style={s}
              onMouseDown={(e) => onResizeMouseDown(e, dir)}
            />
          );
        })}

      {/* Title bar */}
      <div
        className="flex items-center h-9 px-3 bg-[#1a1a1a] border-b border-[#333] shrink-0 select-none"
        onMouseDown={onTitleMouseDown}
        style={{ cursor: isMaximized ? "default" : "move" }}
      >
        <span className="text-[#00ff41] text-xs font-mono flex-1 truncate">
          {win.title}.{win.ext}
        </span>
        <div
          className="flex items-center gap-1"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onMinimize(win.id)}
            className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-[#333] text-[#666] hover:text-[#00ff41] transition-colors"
          >
            <Minus size={10} />
          </button>
          <button
            onClick={() => onMaximize(win.id)}
            className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-[#333] text-[#666] hover:text-[#00ff41] transition-colors"
          >
            <Maximize2 size={10} />
          </button>
          <button
            onClick={() => onClose(win.id)}
            className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-[#3a0000] text-[#666] hover:text-[#ff4141] transition-colors"
          >
            <X size={10} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-3 text-[#ccc]">{win.content}</div>
    </div>
  );
}

// ─── Window definitions ───────────────────────────────────────────────────────

const WIN_DEFS: WinDef[] = [
  {
    id: "home",
    title: "Home",
    ext: "sh",
    content: <HeroSection />,
    defaultW: 720,
    defaultH: 420,
    defaultX: 430,
    defaultY: 280,
  },
  {
    id: "experience",
    title: "Experience",
    ext: "log",
    content: <ExperienceSection />,
    defaultW: 560,
    defaultH: 220,
    defaultX: 360,
    defaultY: 20,
  },
  {
    id: "education",
    title: "Education",
    ext: "fs",
    content: <EducationSection />,
    defaultW: 400,
    defaultH: 180,
    defaultX: 750,
    defaultY: 730,
  },
  {
    id: "skills",
    title: "Skills",
    ext: "sys",
    content: <SkillsSection />,
    defaultW: 380,
    defaultH: 320,
    defaultX: 20,
    defaultY: 330,
  },
  {
    id: "microlearning",
    title: "Microlearning",
    ext: "json",
    content: <MicrolearningSection />,
    defaultW: 460,
    defaultH: 300,
    defaultX: 1200,
    defaultY: 430,
  },
  {
    id: "projects",
    title: "Projects",
    ext: "dir",
    content: <ProjectsSection />,
    defaultW: 420,
    defaultH: 320,
    defaultX: 1200,
    defaultY: 80,
  },
  {
    id: "contact",
    title: "Contact",
    ext: "cmd",
    content: <ContactSection />,
    defaultW: 500,
    defaultH: 300,
    defaultX: 220,
    defaultY: 760,
  },
];

function makeInstance(def: WinDef, z: number): WinInstance {
  return {
    ...def,
    x: def.defaultX,
    y: def.defaultY,
    w: def.defaultW,
    h: def.defaultH,
    state: "normal",
    zIndex: z,
  };
}

// ─── Main WindowManager ───────────────────────────────────────────────────────

export default function App() {
  const [windows, setWindows] = useState<WinInstance[]>(() =>
    WIN_DEFS.map((d, i) => makeInstance(d, i + 1)),
  );
  const [cmdOpen, setCmdOpen] = useState(false);
  const topZ = useRef(WIN_DEFS.length + 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const update = useCallback((id: string, patch: Partial<WinInstance>) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  }, []);

  const focus = useCallback(
    (id: string) => {
      topZ.current += 1;
      update(id, { zIndex: topZ.current, state: "normal" });
    },
    [update],
  );

  const minimize = useCallback(
    (id: string) => update(id, { state: "minimized" }),
    [update],
  );

  const maximize = useCallback((id: string) => {
    setWindows((ws) =>
      ws.map((w) =>
        w.id === id
          ? {
              ...w,
              state: w.state === "maximized" ? "normal" : "maximized",
              zIndex: ++topZ.current,
            }
          : w,
      ),
    );
  }, []);

  const close = useCallback(
    (id: string) => update(id, { state: "minimized" }),
    [update],
  ); // treat close as minimize so sections aren't gone forever

  const move = useCallback(
    (id: string, x: number, y: number) => update(id, { x, y }),
    [update],
  );

  const resize = useCallback(
    (id: string, w: number, h: number, x: number, y: number) =>
      update(id, { w, h, x, y }),
    [update],
  );

  const scrollTo = useCallback((id: string) => focus(id), []); // navigate = bring to front

  const minimized = windows.filter((w) => w.state === "minimized");
  const visible = windows.filter((w) => w.state !== "minimized");

  return (
    <div className="h-screen w-screen bg-[#0a0a0a] text-[#00ff41] font-mono overflow-hidden flex flex-col relative">
      <DynamicBackground />

      {/* ── Top bar ── */}
      <header className="relative z-50 h-12 bg-[#141414] border-b border-[#333] flex items-center px-4 shrink-0">
        <span className="text-[#00ff41] font-bold mr-4">VS_TERMINAL</span>
        <span className="text-xs text-[#666] mr-6">v3.0.4</span>
        <nav className="flex gap-1 flex-1 overflow-x-auto no-scrollbar">
          {WIN_DEFS.map((d) => {
            const w = windows.find((x) => x.id === d.id)!;
            return (
              <button
                key={d.id}
                onClick={() => focus(d.id)}
                className={`px-3 py-1 text-xs rounded-sm border transition-colors whitespace-nowrap
                  ${
                    w.state !== "minimized"
                      ? "border-[#00ff41] text-[#00ff41] bg-[#0d1a0d]"
                      : "border-[#333] text-[#555] hover:text-[#00ff41] hover:border-[#555]"
                  }`}
              >
                {d.title}.{d.ext}
              </button>
            );
          })}
        </nav>
        <div>[You can move windows by dragging them]</div>
        <button
          onClick={() => setCmdOpen(true)}
          className="hidden sm:flex items-center gap-1 text-xs text-[#555] hover:text-white transition-colors ml-4"
        >
          <span className="text-[#00ff41]">CTRL+K</span> CMDS
        </button>
      </header>

      {/* ── Desktop ── */}
      <div className="relative flex-1 overflow-hidden z-10">
        {visible.map((w) => (
          <AppWindow
            key={w.id}
            win={w}
            onFocus={focus}
            onMinimize={minimize}
            onMaximize={maximize}
            onClose={close}
            onMove={move}
            onResize={resize}
          />
        ))}
      </div>

      {/* ── Taskbar ── */}
      <footer className="relative z-50 h-10 bg-[#0d0d0d] border-t border-[#333] flex items-center px-3 gap-2 shrink-0">
        <div className="flex items-center gap-2 flex-1 overflow-x-auto no-scrollbar">
          {minimized.length === 0 && (
            <span className="text-[10px] text-[#444] font-mono">
              USER@PORTFOLIO:~$ <span className="animate-pulse">█</span>
            </span>
          )}
          {minimized.map((w) => (
            <button
              key={w.id}
              onClick={() => focus(w.id)}
              className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-mono border border-[#333] rounded-sm text-[#666] hover:text-[#00ff41] hover:border-[#555] transition-colors whitespace-nowrap"
            >
              <TerminalSquare size={10} />
              {w.title}.{w.ext}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-[10px] text-[#444] shrink-0">
          <span>UTF-8</span>
          <span className="hidden sm:inline">
            {new Date().toLocaleTimeString("en-US", { hour12: false })}
          </span>
        </div>
      </footer>

      {/* ── Mobile FAB ── */}
      <button
        onClick={() => setCmdOpen(true)}
        aria-label="Open command palette"
        className="absolute sm:hidden bottom-14 right-4 w-12 h-12 bg-[#00ff41] text-black rounded-full flex items-center justify-center z-50"
      >
        <Terminal size={20} />
      </button>

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={scrollTo}
      />
    </div>
  );
}
