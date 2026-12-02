import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaAws,
  FaGitAlt,
  FaLinux,
  FaShieldAlt,
  FaBrain,
  FaKey,
  FaCheckCircle,
  FaVolumeUp,
  FaVolumeMute,
} from 'react-icons/fa';
import {
  SiSpringboot,
  SiJavascript,
  SiMongodb,
  SiPostgresql,
  SiFlutter,
  SiExpress,
  SiPostman,
  SiOpencv,
  SiCplusplus,
} from 'react-icons/si';

const KEYCAP_SKILLS = [
  { key: '1', name: 'Java', category: 'Backend', desc: 'OOP, JVM & Enterprise Systems', color: '#f89820', icon: FaJava },
  { key: '2', name: 'Spring Boot', category: 'Backend', desc: 'Microservices & REST APIs', color: '#6DB33F', icon: SiSpringboot },
  { key: '3', name: 'React.js', category: 'Frontend', desc: 'Interactive Component UIs', color: '#61DAFB', icon: FaReact },
  { key: '4', name: 'Node.js', category: 'Backend', desc: 'Event-Driven Server Runtime', color: '#339933', icon: FaNodeJs },
  { key: '5', name: 'Python', category: 'AI & Backend', desc: 'FastAPI, ML & Automation', color: '#3776AB', icon: FaPython },

  { key: 'Q', name: 'PostgreSQL', category: 'Database', desc: 'Relational SQL & Indexing', color: '#4169E1', icon: SiPostgresql },
  { key: 'W', name: 'MongoDB', category: 'Database', desc: 'Replica Sets & Aggregation', color: '#47A248', icon: SiMongodb },
  { key: 'E', name: 'JavaScript', category: 'Language', desc: 'ES6+, Async & Modern Web', color: '#F7DF1E', icon: SiJavascript },
  { key: 'R', name: 'Express.js', category: 'Backend', desc: 'High-Throughput API Routing', color: '#e4e4e7', icon: SiExpress },
  { key: 'T', name: 'AWS Cloud', category: 'Cloud', desc: 'S3, CloudFront & Security', color: '#FF9900', icon: FaAws },

  { key: 'A', name: 'Keycloak SSO', category: 'Security', desc: 'OAuth2, OIDC & Multi-Role IAM', color: '#38BDF8', icon: FaKey },
  { key: 'S', name: 'JWT & RBAC', category: 'Security', desc: 'Stateless Auth & Argon2', color: '#EC4899', icon: FaShieldAlt },
  { key: 'D', name: 'Playwright', category: 'Testing', desc: 'Automated E2E Regression', color: '#2EAD33', icon: FaCheckCircle },
  { key: 'F', name: 'Flutter', category: 'Mobile', desc: 'Cross-Platform Mobile Apps', color: '#02569B', icon: SiFlutter },
  { key: 'G', name: 'C++', category: 'Language', desc: 'Data Structures & Algorithms', color: '#00599C', icon: SiCplusplus },

  { key: 'Z', name: 'YOLOv8 & AI', category: 'AI / CV', desc: 'Real-Time Object & Face Vision', color: '#22d3ee', icon: FaBrain },
  { key: 'X', name: 'OpenCV', category: 'AI / CV', desc: 'Image Processing & Alignment', color: '#818cf8', icon: SiOpencv },
  { key: 'C', name: 'Git & CI/CD', category: 'DevOps', desc: 'GitLab Pipelines & Versioning', color: '#F05032', icon: FaGitAlt },
  { key: 'V', name: 'Linux & PM2', category: 'Infra', desc: 'Production Process Clustering', color: '#FCC624', icon: FaLinux },
  { key: 'B', name: 'Postman', category: 'Tooling', desc: 'API Contracts & Verification', color: '#FF6C37', icon: SiPostman },
];

export const SkillKeyboard3D = () => {
  const [activeSkill, setActiveSkill] = useState(KEYCAP_SKILLS[1]); // Spring Boot default highlight
  const [pressedKey, setPressedKey] = useState(null);
  const [pressCount, setPressCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef(null);
  const stageRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [28, 16]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-18, -4]);

  const playThock = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(175, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.045);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // Ignore audio restrictions
    }
  }, [soundEnabled]);

  const triggerSkill = useCallback(
    (skill) => {
      setActiveSkill(skill);
      setPressedKey(skill.key);
      setPressCount((c) => c + 1);
      playThock();
      setTimeout(() => {
        setPressedKey((prev) => (prev === skill.key ? null : prev));
      }, 150);
    },
    [playThock]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const k = e.key.toUpperCase();
      const match = KEYCAP_SKILLS.find((s) => s.key === k);
      if (match && !e.repeat) {
        triggerSkill(match);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerSkill]);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const ActiveIcon = activeSkill.icon;

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="keyboard-stage relative w-full max-w-[540px] mx-auto select-none py-4"
    >
      {/* Ambient Radial Glow matching active keycap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full blur-3xl opacity-25 transition-colors duration-500"
        style={{ background: activeSkill.color }}
      />

      {/* Floating OLED Skill Readout HUD */}
      <motion.div
        key={activeSkill.name}
        initial={{ opacity: 0.7, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="relative z-20 mb-5 mx-auto max-w-md rounded-2xl border border-white/12 bg-zinc-950/85 backdrop-blur-xl px-4 py-3.5 shadow-2xl flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10 shadow-inner"
            style={{
              backgroundColor: `${activeSkill.color}1c`,
              color: activeSkill.color,
            }}
          >
            <ActiveIcon className="text-xl" />
          </div>
          <div className="min-w-0 text-left">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm sm:text-base font-bold text-zinc-100 truncate">
                {activeSkill.name}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/8 text-zinc-300 border border-white/10 shrink-0">
                {activeSkill.category}
              </span>
            </div>
            <p className="text-xs text-zinc-400 truncate mt-0.5">
              {activeSkill.desc}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex flex-col items-end shrink-0 pl-2 border-l border-white/10">
          <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">
            KEY [{activeSkill.key}]
          </span>
          <span className="font-mono text-xs font-bold text-zinc-200">
            {String(pressCount).padStart(4, '0')}
          </span>
        </div>
      </motion.div>

      {/* 3D Isometric Mechanical Keyboard Deck */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          rotateZ: -6,
        }}
        className="keyboard-chassis relative mx-auto rounded-[26px] p-3.5 sm:p-5 bg-gradient-to-b from-zinc-800/95 via-zinc-900 to-zinc-950 border border-white/15 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.92),0_10px_0_0_#11131a,0_12px_25px_rgba(0,0,0,0.85)]"
      >
        {/* Top Machined Aluminum Bar / OLED Strip */}
        <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              ALV-3D // SKILL DECK
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] text-zinc-500 hidden sm:inline">
              PRESS OR TYPE KEYS
            </span>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? 'Mute keycap sound' : 'Enable keycap sound'}
              className="cursor-can-hover p-1.5 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-colors text-xs cursor-pointer"
              title={soundEnabled ? 'Sound ON' : 'Sound Muted'}
            >
              {soundEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
            </button>
          </div>
        </div>

        {/* Recessed Switch Plate */}
        <div className="grid grid-cols-5 gap-2 sm:gap-2.5 p-2 rounded-2xl bg-black/65 border border-white/5 shadow-inner">
          {KEYCAP_SKILLS.map((skill) => {
            const Icon = skill.icon;
            const isPressed = pressedKey === skill.key;
            const isSelected = activeSkill.key === skill.key;

            return (
              <button
                key={skill.key}
                type="button"
                onMouseEnter={() => setActiveSkill(skill)}
                onClick={() => triggerSkill(skill)}
                aria-label={`${skill.name} — ${skill.desc}`}
                style={{
                  transform: isPressed ? 'translateY(5px)' : 'translateY(0px)',
                  boxShadow: isPressed
                    ? `0 1px 0 0 #18181b, 0 0 18px -2px ${skill.color}88`
                    : isSelected
                      ? `0 6px 0 0 #18181b, 0 9px 18px -3px ${skill.color}66, inset 0 1px 0 0 rgba(255,255,255,0.22)`
                      : '0 6px 0 0 #141418, 0 8px 14px rgba(0,0,0,0.65), inset 0 1px 0 0 rgba(255,255,255,0.12)',
                  borderColor: isSelected ? `${skill.color}99` : 'rgba(255,255,255,0.1)',
                }}
                className="keycap-3d cursor-can-hover group relative aspect-square rounded-xl bg-gradient-to-b from-zinc-800 to-zinc-900 border flex flex-col items-center justify-center p-1.5 sm:p-2 cursor-pointer focus:outline-none"
              >
                {/* Key Legend Top-Left */}
                <span className="absolute top-1 left-1.5 font-mono text-[8px] sm:text-[9px] font-bold text-zinc-500 group-hover:text-zinc-300">
                  {skill.key}
                </span>

                {/* Skill Icon */}
                <Icon
                  className="text-lg sm:text-2xl transition-transform duration-200 group-hover:scale-110 mt-1"
                  style={{ color: skill.color }}
                />

                {/* Tiny Bottom Label */}
                <span className="mt-1 text-[8px] sm:text-[9px] font-medium text-zinc-400 group-hover:text-zinc-100 truncate max-w-full leading-none">
                  {skill.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Spacebar Accent Row */}
        <div className="mt-2.5 px-2">
          <button
            type="button"
            onClick={() => {
              const nextIdx =
                (KEYCAP_SKILLS.findIndex((s) => s.key === activeSkill.key) + 1) %
                KEYCAP_SKILLS.length;
              triggerSkill(KEYCAP_SKILLS[nextIdx]);
            }}
            className="cursor-can-hover w-full h-9 rounded-xl bg-gradient-to-b from-zinc-800 to-zinc-900 border border-white/12 shadow-[0_5px_0_0_#141418,inset_0_1px_0_0_rgba(255,255,255,0.14)] active:translate-y-1 active:shadow-[0_1px_0_0_#141418] transition-all flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-300 hover:text-white cursor-pointer"
          >
            <span>SPACE — CYCLE TECH STACK</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SkillKeyboard3D;
