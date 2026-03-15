// ... (imports remain the same)
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Briefcase,
  GraduationCap,
  Code2,
  Globe,
  ExternalLink,
  MapPin,
  FileDown
} from 'lucide-react';
import LuxuryNavbar from './components/LuxuryNavbar';
import { generateResume } from './components/ResumeGenerator';
import { PORTFOLIO_DATA } from './constants';

// Lazy-load heavy components for faster initial page load
const ASCIIText = lazy(() => import('./components/ASCIIText'));
const CurvedLoop = lazy(() => import('./components/CurvedLoop/CurvedLoop'));
const FluidIntro = lazy(() => import('./components/FluidIntro'));
const TextPressure = lazy(() => import('./components/TextPressure'));
const UnicornStudio = lazy(() => import('unicornstudio-react'));

// ... (SectionHeading, SpotlightCard, ProjectCard, SkillPill components remain the same)

interface SectionHeadingProps {
  children: React.ReactNode;
  number: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ children, number }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
    className="flex items-end mb-16"
  >
    <span className="text-lux-gold font-mono text-xl mr-4">{number}</span>
    <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tight leading-none">
      {children}
    </h2>
    <div className="h-[1px] bg-neutral-800 flex-grow ml-8 mb-2" />
  </motion.div>
);

const SpotlightCard = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setOpacity(1);
  };

  const handleBlur = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleFocus}
      onMouseLeave={handleBlur}
      className={`relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50 backdrop-blur-md transition-colors duration-300 hover:border-neutral-700 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(212, 175, 55, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative h-full p-6 md:p-8 flex flex-col justify-between">{children}</div>
    </div>
  );
};

interface ProjectCardProps {
  project: typeof PORTFOLIO_DATA['projects'][0];
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative bg-neutral-900 border border-neutral-800 p-8 rounded-sm hover:border-lux-gold/50 transition-all duration-500 overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
      {project.link ? (
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-lux-gold hover:text-white transition-colors"
          aria-label={`View ${project.name} on GitHub`}
        >
          <Github size={24} />
        </a>
      ) : (
        <ExternalLink className="text-lux-gold" size={24} />
      )}
    </div>
    
    <div className="mb-6">
      <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-lux-gold transition-colors">{project.name}</h3>
      <p className="text-neutral-400 font-sans leading-relaxed text-sm h-20 overflow-hidden">
        {project.description}
      </p>
    </div>
    
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech, i) => (
          <span key={i} className="text-xs font-mono text-lux-gold bg-lux-gold/10 px-2 py-1 rounded">
            {tech}
          </span>
        ))}
      </div>
      <div className="border-t border-neutral-800 pt-4">
        <ul className="list-disc list-inside text-neutral-500 text-xs space-y-1">
          {project.highlights.slice(0, 2).map((highlight, i) => (
            <li key={i}>{highlight}</li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

interface SkillItem {
  label: string;
  href: string;
  rotation: number;
  hoverStyles: {
    bgColor: string;
    textColor: string;
  };
}

const SkillPill: React.FC<{ item: SkillItem; index: number }> = ({ item, index }) => {
  const floatDuration = 3 + Math.random() * 2;
  
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 100 }}
      whileInView={{ scale: 1, opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: index * 0.08 
      }}
      className="relative z-10"
    >
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [item.rotation, item.rotation - 2, item.rotation + 2, item.rotation]
        }}
        transition={{
          y: {
            duration: floatDuration,
            repeat: Infinity,
            ease: "easeInOut"
          },
          rotate: {
            duration: floatDuration * 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        whileHover={{ 
          scale: 1.15, 
          rotate: 0,
          zIndex: 50,
          transition: { duration: 0.3 }
        }}
        className="group cursor-default relative"
      >
         <div 
           className="px-8 py-5 md:px-12 md:py-8 rounded-full shadow-2xl backdrop-blur-md border border-neutral-800/50 transition-all duration-300 overflow-hidden relative"
           style={{
             backgroundColor: 'rgba(20, 20, 20, 0.8)',
           }}
         >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ backgroundColor: item.hoverStyles.bgColor }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
            <span 
              className="relative z-10 font-serif text-2xl md:text-5xl text-neutral-300 group-hover:text-white transition-colors duration-300 block whitespace-nowrap"
              style={{ 
                color: item.hoverStyles?.textColor === '#000' ? '#e5e5e5' : undefined 
              }}
            >
              <span className="group-hover:text-inherit" style={{ color: 'inherit' }}>
                 <span className={`transition-colors duration-300 ${item.hoverStyles.textColor === '#000' ? 'group-hover:text-black' : 'group-hover:text-white'}`}>
                   {item.label}
                 </span>
              </span>
            </span>
         </div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [dimensions, setDimensions] = useState({ 
    width: typeof window !== 'undefined' ? window.innerWidth : 0, 
    height: typeof window !== 'undefined' ? window.innerHeight : 0 
  });

  // Parallax hooks for Intro section
  const introRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ["start end", "end start"]
  });

  const introBgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const introTextY = useTransform(scrollYProgress, [0, 1], ["25%", "-25%"]);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ 
        width: window.innerWidth, 
        height: window.innerHeight 
      });
    };
    
    // Initial resize check
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);



  const technicalSkillsItems: SkillItem[] = [
    { label: 'Java', href: '#skills', rotation: -6, hoverStyles: { bgColor: '#f89820', textColor: '#fff' } },
    { label: 'Spring Boot', href: '#skills', rotation: 4, hoverStyles: { bgColor: '#6db33f', textColor: '#fff' } },
    { label: 'React.js', href: '#skills', rotation: -3, hoverStyles: { bgColor: '#61dafb', textColor: '#000' } },
    { label: 'MySQL', href: '#skills', rotation: 5, hoverStyles: { bgColor: '#00758f', textColor: '#fff' } },
    { label: 'REST APIs', href: '#skills', rotation: -5, hoverStyles: { bgColor: '#d4af37', textColor: '#000' } },
    { label: 'Microservices', href: '#skills', rotation: 3, hoverStyles: { bgColor: '#ffffff', textColor: '#000' } },
    { label: 'Git', href: '#skills', rotation: -4, hoverStyles: { bgColor: '#f1502f', textColor: '#fff' } },
    { label: 'System Design', href: '#skills', rotation: 6, hoverStyles: { bgColor: '#c0c0c0', textColor: '#000' } },
    { label: 'JavaScript', href: '#skills', rotation: -2, hoverStyles: { bgColor: '#f7df1e', textColor: '#000' } },
    { label: 'Docker', href: '#skills', rotation: 4, hoverStyles: { bgColor: '#2496ed', textColor: '#fff' } },
  ];

  return (
    <Suspense fallback={<div className="bg-lux-black min-h-screen" />}>
    <div className="bg-lux-black min-h-screen text-neutral-200 selection:bg-lux-gold selection:text-black pb-24">
      
      {/* Navbar Navigation */}
      <LuxuryNavbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
         {/* Background Fallback in case Unicorn Studio fails */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#050505_100%)] z-0" />
         
         <div className="absolute inset-0 z-10 flex items-center justify-center -ml-20 md:-ml-32 mt-24">
          {dimensions.width > 0 && (
             <UnicornStudio 
               projectId="iOxnKOUqv8BvVWzrnkv6" 
               width={dimensions.width * 1.2} 
               height={dimensions.height * 1.2} 
               dpi={1.5}
                scale={1}
             />
          )}
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent z-40 pointer-events-none" />
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="text-[10px] font-mono tracking-widest text-neutral-500">SCROLL</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-lux-gold to-transparent" />
        </motion.div>
      </section>

      {/* Intro Section - Updated with TextPressure and Parallax */}
      <section id="intro" ref={introRef} className="min-h-screen relative bg-lux-black z-10 overflow-hidden flex flex-col">
         {/* The 3D Fluid Glass Effect (Background) */}
         <motion.div 
            className="absolute inset-0 z-0"
            style={{ y: introBgY, scale: 1.1 }}
          >
              <FluidIntro />
          </motion.div>

         {/* Centered Content Container */}
         <div className="flex-1 flex flex-col items-center justify-center relative z-20 px-6 pt-24 pb-16">
           
           {/* Interactive Name — compact and subtle */}
           <motion.div 
              className="w-full max-w-4xl mb-8"
              style={{ y: introTextY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              <div className="w-full h-[150px] md:h-[200px] relative pointer-events-auto mix-blend-overlay opacity-70">
                 <TextPressure 
                    text="SAI GAGAN"
                    flex={true}
                    alpha={false}
                    stroke={false}
                    width={true}
                    weight={true}
                    italic={true}
                    textColor="#ffffff"
                    strokeColor="#ff0000"
                    minFontSize={28}
                 />
              </div>
           </motion.div>

           {/* Summary Card */}
           <motion.div
             className="pointer-events-auto w-full max-w-2xl"
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
           >
              <div className="p-[1px] bg-gradient-to-b from-white/10 to-transparent rounded-lg mb-8 relative overflow-hidden group">
                   <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-lux-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                   <div className="bg-neutral-950/60 backdrop-blur-sm p-6 md:p-8 rounded-lg border border-white/5 relative z-10 transition-colors duration-500 group-hover:bg-neutral-900/80">
                       <p className="text-neutral-300 font-sans text-center text-sm md:text-base leading-relaxed">
                         {PORTFOLIO_DATA.basics.summary}
                       </p>
                   </div>
              </div>
           </motion.div>

           {/* Social Buttons */}
           <motion.div
             className="pointer-events-auto"
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
           >
               <div className="flex justify-center gap-6">
                 {PORTFOLIO_DATA.basics.profiles.map((profile, idx) => (
                   <a 
                     key={idx} 
                     href={profile.url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="group relative p-3 md:p-4 rounded-full bg-neutral-900/50 border border-neutral-800 hover:border-lux-gold/50 transition-all duration-300 hover:scale-110 overflow-hidden"
                   >
                     <div className="absolute inset-0 bg-lux-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                     <div className="relative z-10 text-neutral-400 group-hover:text-lux-gold">
                        {profile.network === 'GitHub' ? <Github size={20} /> : <Linkedin size={20} />}
                     </div>
                   </a>
                 ))}
                 <a 
                    href={`mailto:${PORTFOLIO_DATA.basics.email}`}
                    className="group relative p-3 md:p-4 rounded-full bg-neutral-900/50 border border-neutral-800 hover:border-lux-gold/50 transition-all duration-300 hover:scale-110 overflow-hidden"
                 >
                    <div className="absolute inset-0 bg-lux-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <div className="relative z-10 text-neutral-400 group-hover:text-lux-gold">
                       <Mail size={20} />
                    </div>
                 </a>
                 
                 {/* Download Resume Button */}
                 <button 
                    onClick={generateResume}
                    className="group relative p-3 md:p-4 rounded-full bg-neutral-900/50 border border-neutral-800 hover:border-lux-gold/50 transition-all duration-300 hover:scale-110 overflow-hidden"
                    aria-label="Download Resume"
                 >
                    <div className="absolute inset-0 bg-lux-gold/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <div className="relative z-10 text-neutral-400 group-hover:text-lux-gold">
                       <FileDown size={20} />
                    </div>
                 </button>
               </div>
           </motion.div>
         </div>
       </section>

      {/* About & Stats - Enhanced Bento Grid Layout */}
      {/* ... (Rest of the component remains the same) ... */}
      <section id="about" className="py-32 bg-neutral-950/50 relative z-10 overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lux-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <SectionHeading number="01">About Me</SectionHeading>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Bio */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
              >
                <h3 className="text-3xl md:text-5xl font-serif text-white leading-tight mb-8">
                  I validate & design technical learning content across <span className="text-lux-gold italic">all technical courses</span>.
                </h3>
                
                <div className="space-y-6 text-neutral-400 font-sans text-lg leading-relaxed">
                  <p>
                    My passion lies in bridging the gap between complex code and clear understanding. As an Associate Learning Designer, I ensure technical accuracy in educational materials, testing and validating hands-on demos to guarantee a seamless learner experience.
                  </p>
                  <p>
                    Based in <span className="text-white">{PORTFOLIO_DATA.basics.location.city}, {PORTFOLIO_DATA.basics.location.country}</span>, I combine my full-stack development background with instructional design principles to craft robust, error-free technical courses.
                  </p>
                  <p>
                     When I'm not debugging courseware, I'm exploring new scene-driven web technologies and refining my own coding skills.
                  </p>
                </div>
              </motion.div>
            </div>
            
            {/* Right Column: Bento Grid Stats */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4 auto-rows-min">
               
               {/* Experience Card */}
               <SpotlightCard className="col-span-1 min-h-[160px]">
                  <div className="h-full flex flex-col justify-between">
                     <Briefcase className="text-lux-gold mb-4" size={24} />
                     <div>
                        <h4 className="text-4xl font-serif text-white">10</h4>
                        <p className="font-mono text-xs text-neutral-500 uppercase tracking-widest mt-1">Months Exp</p>
                     </div>
                  </div>
               </SpotlightCard>

               {/* Projects Card */}
               <SpotlightCard className="col-span-1 min-h-[160px]">
                  <div className="h-full flex flex-col justify-between">
                     <Code2 className="text-lux-gold mb-4" size={24} />
                     <div>
                        <h4 className="text-4xl font-serif text-white">{PORTFOLIO_DATA.projects.length}</h4>
                        <p className="font-mono text-xs text-neutral-500 uppercase tracking-widest mt-1">Projects</p>
                     </div>
                  </div>
               </SpotlightCard>

               {/* Education Card */}
               <SpotlightCard className="col-span-2">
                  <div className="flex items-start gap-4">
                     <div className="p-3 rounded-full bg-lux-gold/10 text-lux-gold shrink-0">
                        <GraduationCap size={24} />
                     </div>
                     <div>
                        <h5 className="text-xl font-serif text-white mb-1">{PORTFOLIO_DATA.education[0].degree}</h5>
                        <p className="text-sm text-neutral-400 mb-2">{PORTFOLIO_DATA.education[0].institution}</p>
                        <span className="inline-block px-2 py-1 bg-neutral-800 rounded text-[10px] font-mono text-lux-gold/80">
                           {PORTFOLIO_DATA.education[0].field}
                        </span>
                     </div>
                  </div>
               </SpotlightCard>
               
               {/* Status / Location Card */}
                <SpotlightCard className="col-span-2">
                  <div className="flex items-center gap-4">
                     <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 shrink-0">
                        <Globe size={24} />
                     </div>
                     <div>
                        <h5 className="text-lg font-serif text-white mb-0.5">Open to Work</h5>
                        <p className="text-xs font-mono text-neutral-500 uppercase tracking-wide">
                           Based in {PORTFOLIO_DATA.basics.location.city} • Relocation {PORTFOLIO_DATA.preferences.openToRelocation ? 'Available' : 'No'}
                        </p>
                     </div>
                  </div>
               </SpotlightCard>

            </div>
          </div>
        </div>
      </section>

      {/* Skills - Scroll Triggered Pop Up */}
      <section id="skills" className="relative min-h-screen flex flex-col justify-center items-center bg-neutral-900 z-20 overflow-hidden py-24">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-30">
          <div className="w-full max-w-5xl mx-auto">
             <SectionHeading number="02">Technical Arsenal</SectionHeading>
          </div>
          
          <div className="flex flex-wrap justify-center content-center gap-6 md:gap-10 max-w-7xl mx-auto py-12 perspective-1000">
             {technicalSkillsItems.map((item, idx) => (
                <SkillPill key={idx} item={item} index={idx} />
             ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-24 bg-neutral-950/50 relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <SectionHeading number="03">Experience</SectionHeading>
          
          <div className="relative border-l border-neutral-800 ml-4 md:ml-0 space-y-16">
            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-12"
              >
                <span className="absolute -left-[5px] top-2 w-[10px] h-[10px] bg-lux-gold rounded-full ring-4 ring-neutral-950" />
                
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-4">
                  <h3 className="text-2xl font-serif text-white">{exp.role}</h3>
                  <span className="font-mono text-sm text-lux-gold mt-1 sm:mt-0">{exp.startDate} — {exp.endDate}</span>
                </div>
                
                <div className="flex items-center text-neutral-400 mb-6 font-sans">
                  <span className="mr-4 font-semibold text-white">{exp.company}</span>
                  <MapPin size={14} className="mr-1" />
                  <span className="text-sm">{exp.location}</span>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex items-start text-neutral-400 leading-relaxed text-sm md:text-base">
                      <span className="text-lux-gold mr-3 mt-1.5 text-xs">◆</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-neutral-950 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <SectionHeading number="04">Selected Works</SectionHeading>
          <div className="grid md:grid-cols-2 gap-8">
            {PORTFOLIO_DATA.projects.map((project, idx) => (
              <ProjectCard key={idx} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Curved Loop Animation - Divider */}
      <div className="w-full bg-neutral-950 py-10 relative z-20 overflow-hidden">
        <CurvedLoop 
          marqueeText="AVAILABLE FOR OPPORTUNITIES ✦ LETS BUILD SOMETHING GREAT ✦ " 
          speed={3} 
          curveAmount={80} 
          className="text-lux-gold/80" 
          direction="left"
        />
      </div>

      {/* Contact */}
      <section id="contact" className="py-32 bg-neutral-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-screen">
           <ASCIIText 
             text="CONTACT" 
             enableWaves={false} 
             asciiFontSize={12} 
             textFontSize={100} 
             textColor="#333"
           />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-serif text-white mb-8">Let's Create Together</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto mb-12 text-lg">
              I am currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <a 
              href={`mailto:${PORTFOLIO_DATA.basics.email}`}
              className="inline-block bg-lux-gold text-neutral-950 font-mono font-bold px-10 py-4 rounded-sm hover:bg-white transition-colors duration-300 tracking-wider"
            >
              SAY HELLO
            </a>

            <div className="mt-24 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-sm font-mono">
              <p>© 2025 Sai Gagan. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                 {PORTFOLIO_DATA.basics.profiles.map((p, i) => (
                   <a key={i} href={p.url} className="hover:text-lux-gold transition-colors">{p.network}</a>
                 ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
    </Suspense>
  );
}