import React, { useEffect, useRef, useState } from 'react';
import * as GsapPkg from 'gsap';
import './PillNav.css';

// Robust GSAP import for CDN environments
// @ts-ignore
const gsap = GsapPkg?.default || GsapPkg;

export interface PillNavItem {
  label: string;
  href: string;
  ariaLabel?: string;
}

interface PillNavProps {
  logo?: string;
  logoAlt?: string;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  onMobileMenuClick?: (isOpen: boolean) => void;
  initialLoadAnimation?: boolean;
  visible?: boolean;
  onScrollTo?: (href: string) => void;
}

const PillNav: React.FC<PillNavProps> = ({
  logo,
  logoAlt = 'Logo',
  items,
  activeHref,
  className = '',
  ease = 'power3.easeOut',
  baseColor = '#d4af37',
  pillColor = 'transparent',
  hoveredPillTextColor = '#000000',
  pillTextColor = '#a3a3a3',
  onMobileMenuClick,
  initialLoadAnimation = true,
  visible = true,
  onScrollTo
}) => {
  const resolvedPillTextColor = pillTextColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const circleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tlRefs = useRef<(any | null)[]>([]);
  const logoImgRef = useRef<HTMLImageElement>(null);
  const logoTweenRef = useRef<any | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!gsap) return; // Guard against missing gsap
    const layout = () => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        // Calculate radius to cover the pill
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`
        });

        const label = pill.querySelector('.pill-label');
        const white = pill.querySelector('.pill-label-hover');

        if (label) gsap.set(label, { y: 0 });
        if (white) gsap.set(white, { y: h + 12, opacity: 0 });

        // Kill existing timeline
        if (tlRefs.current[index]) {
            tlRefs.current[index]?.kill();
        }

        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.6, ease, overwrite: 'auto' }, 0);

        if (label) {
          tl.to(label, { y: -(h + 8), duration: 0.6, ease, overwrite: 'auto' }, 0);
        }

        if (white) {
          gsap.set(white, { y: Math.ceil(h + 20), opacity: 0 });
          tl.to(white, { y: 0, opacity: 1, duration: 0.6, ease, overwrite: 'auto' }, 0);
        }

        tlRefs.current[index] = tl;
        
        // If this item is active, play animation immediately
        const href = items[index]?.href;
        if (href === activeHref) {
            tl.progress(1);
        } else {
            tl.progress(0);
        }
      });
    };

    layout();
    
    // Slight delay to ensure fonts/layout are ready
    const timeout = setTimeout(layout, 100);

    const onResize = () => layout();
    window.addEventListener('resize', onResize);

    // Initial animations
    if (initialLoadAnimation && gsap) {
      const logo = logoRef.current;
      const navItems = navItemsRef.current;

      if (logo) {
        gsap.set(logo, { scale: 0, rotation: -180 });
        gsap.to(logo, {
          scale: 1,
          rotation: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
          delay: 0.2
        });
      }

      if (navItems) {
        gsap.set(navItems, { opacity: 0, y: -20 });
        gsap.to(navItems, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.3
        });
      }
    }

    return () => {
        window.removeEventListener('resize', onResize);
        clearTimeout(timeout);
    };
  }, [items, ease, initialLoadAnimation]);

  // Watch for activeHref changes to update state
  useEffect(() => {
    if (!gsap) return;
    items.forEach((item, i) => {
        const tl = tlRefs.current[i];
        if (!tl) return;
        
        if (item.href === activeHref) {
            gsap.to(tl, { time: tl.duration(), duration: 0.4, ease: 'power2.out' });
        } else {
            gsap.to(tl, { time: 0, duration: 0.3, ease: 'power2.out' });
        }
    });
  }, [activeHref, items]);

  const handleEnter = (i: number) => {
    if (!gsap) return;
    if (items[i].href === activeHref) return; // Already active
    const tl = tlRefs.current[i];
    if (!tl) return;
    gsap.to(tl, { time: tl.duration(), duration: 0.4, ease: 'power2.out' });
  };

  const handleLeave = (i: number) => {
    if (!gsap) return;
    if (items[i].href === activeHref) return; // Keep active
    const tl = tlRefs.current[i];
    if (!tl) return;
    gsap.to(tl, { time: 0, duration: 0.3, ease: 'power2.in' });
  };

  const handleLogoEnter = () => {
    if (!gsap) return;
    const img = logoImgRef.current;
    if (!img) return;
    logoTweenRef.current?.kill();
    gsap.set(img, { rotate: 0 });
    logoTweenRef.current = gsap.to(img, {
      rotate: 360,
      duration: 0.6,
      ease: 'back.out(1.7)',
      overwrite: 'auto'
    });
  };

  const toggleMobileMenu = () => {
    if (!gsap) return;
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);

    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll('.hamburger-line');
      if (newState) {
        gsap.to(lines[0], { rotation: 45, y: 6, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: -45, y: -6, duration: 0.3, ease });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
      }
    }

    if (menu) {
      if (newState) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(
          menu,
          { opacity: 0, scale: 0.9, y: 10 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: 'back.out(1.2)',
          }
        );
      } else {
        gsap.to(menu, {
          opacity: 0,
          scale: 0.9,
          y: 10,
          duration: 0.2,
          ease: 'power3.in',
          onComplete: () => {
            gsap.set(menu, { visibility: 'hidden' });
          }
        });
      }
    }

    if (onMobileMenuClick) onMobileMenuClick(newState);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    // Close mobile menu if open
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }

    if (onScrollTo) {
        onScrollTo(href);
        return;
    }

    // Fallback Smooth scroll logic
    const targetId = href.replace('#', '');
    const elem = document.getElementById(targetId);
    
    if (elem) {
      const topOffset = 0; 
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - topOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    } else {
        if (href === '#') {
             window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
  };

  const cssVars = {
    ['--base']: baseColor,
    ['--pill-bg']: pillColor,
    ['--hover-text']: hoveredPillTextColor,
    ['--pill-text']: resolvedPillTextColor
  } as React.CSSProperties;

  return (
    <div className={`pill-nav-container ${!visible ? 'nav-hidden' : ''}`}>
      <nav className={`pill-nav ${className}`} aria-label="Primary" style={cssVars}>
        <a
            className="pill-logo"
            href="#home"
            aria-label="Home"
            onMouseEnter={handleLogoEnter}
            onClick={(e) => handleLinkClick(e, '#home')}
            ref={logoRef}
          >
            {logo ? (
                <img src={logo} alt={logoAlt} ref={logoImgRef} />
            ) : (
                <span className="font-serif text-lg font-bold text-[#d4af37]">SG</span>
            )}
          </a>

        <div className="pill-nav-items desktop-only" ref={navItemsRef}>
          <ul className="pill-list" role="menubar">
            {items.map((item, i) => (
              <li key={item.href || `item-${i}`} role="none">
                <a
                  role="menuitem"
                  href={item.href}
                  className={`pill${activeHref === item.href ? ' is-active' : ''}`}
                  aria-label={item.ariaLabel || item.label}
                  onMouseEnter={() => handleEnter(i)}
                  onMouseLeave={() => handleLeave(i)}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  <span
                    className="hover-circle"
                    aria-hidden="true"
                    ref={el => {
                      circleRefs.current[i] = el;
                    }}
                  />
                  <span className="label-stack">
                    <span className="pill-label">{item.label}</span>
                    <span className="pill-label-hover" aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          className="mobile-menu-button mobile-only"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          ref={hamburgerRef}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      <div className="mobile-menu-popover mobile-only" ref={mobileMenuRef} style={cssVars}>
        <ul className="mobile-menu-list">
          {items.map((item, i) => (
            <li key={item.href || `mobile-item-${i}`}>
                <a
                  href={item.href}
                  className={`mobile-menu-link${activeHref === item.href ? ' is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PillNav;