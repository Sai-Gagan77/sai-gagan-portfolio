import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { id: 'home', label: 'HOME' },
  { id: 'intro', label: 'PROFILE' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'CAREER' },
  { id: 'projects', label: 'WORK' },
  { id: 'contact', label: 'CONNECT' },
];

export default function LuxuryNavbar() {
  const navRef = useRef<HTMLElement>(null);
  const buttonsRef = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const activeRef = useRef('home');

  // Active section tracking via direct DOM manipulation
  useEffect(() => {
    const sectionIds = navItems.map(item => item.id);

    const applyStyles = (activeId: string) => {
      for (const item of navItems) {
        const btn = buttonsRef.current[item.id];
        if (!btn) continue;

        if (item.id === activeId) {
          btn.style.background = 'rgba(255, 255, 255, 0.12)';
          btn.style.color = '#fff';
          btn.style.fontWeight = '800';
          btn.style.boxShadow = 'none';
        } else {
          btn.style.background = 'transparent';
          btn.style.color = '#737373';
          btn.style.fontWeight = '700';
          btn.style.boxShadow = 'none';
        }
      }
    };

    const tick = () => {
      const triggerY = window.innerHeight * 0.35;
      let found = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          found = id;
        }
      }

      if (found !== activeRef.current) {
        activeRef.current = found;
        applyStyles(found);

        // Auto-scroll nav to keep active item centered
        const activeBtn = buttonsRef.current[found];
        const navEl = navRef.current;
        if (activeBtn && navEl) {
          const navRect = navEl.getBoundingClientRect();
          const btnRect = activeBtn.getBoundingClientRect();
          const offset = btnRect.left - navRect.left;
          const desired = (navRect.width - btnRect.width) / 2;
          if (Math.abs(offset - desired) > 2) {
            navEl.scrollBy({ left: offset - desired, behavior: 'smooth' });
          }
        }
      }

      requestAnimationFrame(tick);
    };

    const rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Setup hover effects
  useEffect(() => {
    const handlers: Array<() => void> = [];

    for (const item of navItems) {
      const btn = buttonsRef.current[item.id];
      if (!btn) continue;

      const onEnter = () => {
        if (activeRef.current !== item.id) {
          btn.style.background = 'rgba(255,255,255,0.1)';
          btn.style.color = '#fff';
        }
      };

      const onLeave = () => {
        if (activeRef.current !== item.id) {
          btn.style.background = 'transparent';
          btn.style.color = '#737373';
        }
      };

      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);
      handlers.push(() => {
        btn.removeEventListener('mouseenter', onEnter);
        btn.removeEventListener('mouseleave', onLeave);
      });
    }

    return () => handlers.forEach(fn => fn());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 24,
        left: 0,
        width: '100%',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        padding: '0 16px',
      }}
    >
      <motion.nav
        ref={navRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{
          pointerEvents: 'auto',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          padding: 8,
          borderRadius: 9999,
          backgroundColor: 'rgba(10, 10, 10, 0.9)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)',
          overflowX: 'auto',
          maxWidth: '100%',
        }}
        className="no-scrollbar"
      >
        {navItems.map((item, idx) => (
          <button
            type="button"
            key={item.id}
            ref={(el) => { buttonsRef.current[item.id] = el; }}
            onClick={() => scrollTo(item.id)}
            style={{
              position: 'relative',
              padding: '8px 20px',
              borderRadius: 9999,
              fontSize: 11,
              fontFamily: '"IBM Plex Mono", monospace',
              fontWeight: idx === 0 ? 800 : 700,
              letterSpacing: '0.1em',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              cursor: 'pointer',
              border: 'none',
              outline: 'none',
              background: idx === 0 ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
              color: idx === 0 ? '#fff' : '#737373',
              boxShadow: 'none',
              transition: 'background 0.3s, color 0.3s, box-shadow 0.3s, font-weight 0.2s',
            }}
          >
            {item.label}
          </button>
        ))}
      </motion.nav>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}