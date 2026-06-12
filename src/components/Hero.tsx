import { useRef, useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// ── Social Icon SVGs ─────────────────────────────────────────────────────────
const LinkedInIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

// ── Animated Scroll Indicator — white tones for dark bg ─────────────────────
function ScrollIndicator() {
  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Mouse silhouette */}
      <div
        className="w-[22px] h-[36px] rounded-full flex justify-center items-start pt-[7px]"
        style={{ border: '1.5px solid rgba(255,255,255,0.22)' }}
      >
        <motion.div
          className="w-[3px] h-[6px] rounded-full bg-white/35"
          animate={{ y: [0, 9, 0], opacity: [0.7, 0.1, 0.7] }}
          transition={{ delay: 3.4, duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      {/* Triple cascading chevrons */}
      <div className="flex flex-col items-center gap-[3px]">
        {[0, 1, 2].map((i) => (
          <motion.svg
            key={i}
            width="10" height="6" viewBox="0 0 10 6" fill="none"
            animate={{ opacity: [0, 1, 0], y: [0, 3, 0] }}
            transition={{ delay: 3.2 + i * 0.18, duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M1 1L5 5L9 1" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        ))}
      </div>
      <span className="font-sans text-[11px] text-white/30 tracking-[0.4em] lowercase">scroll down</span>
    </motion.div>
  );
}

// ── Main Hero ────────────────────────────────────────────────────────────────
export default function Hero() {
  const shouldReduce = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  // Map mouse movement to subtle offsets
  const earthParallaxX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const earthParallaxY = useTransform(springY, [-0.5, 0.5], [-12, 12]);

  const starsParallaxX = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const starsParallaxY = useTransform(springY, [-0.5, 0.5], [-20, 20]);

  const ringParallaxX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const ringParallaxY = useTransform(springY, [-0.5, 0.5], [-30, 30]);

  useEffect(() => {
    if (shouldReduce) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { clientWidth, clientHeight } = document.documentElement;
      const x = (e.clientX / clientWidth) - 0.5;
      const y = (e.clientY / clientHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, shouldReduce]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 80, damping: 25, restDelta: 0.001 });

  // Outgoing scroll transformations
  const heroY = useTransform(smoothScroll, [0, 1], [0, -120]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.75], [1, 0]);
  const heroScale = useTransform(smoothScroll, [0, 0.75], [1, 0.96]);

  const sidebarY = useTransform(smoothScroll, [0, 1], [0, -80]);
  const sidebarOpacity = useTransform(smoothScroll, [0, 0.6], [1, 0]);

  const earthOpacity = useTransform(smoothScroll, [0, 0.8], [1, 0]);
  const earthScale = useTransform(smoothScroll, [0, 1], [1, 1.12]);

  const socials = [
    { href: 'https://www.linkedin.com/in/rongali-geetanjali', Icon: LinkedInIcon, label: 'LinkedIn'  },
    { href: 'https://wa.me/917382140532',                     Icon: WhatsAppIcon, label: 'WhatsApp'  },
    { href: 'https://github.com/rongaligeetanjali',           Icon: GitHubIcon,   label: 'GitHub'    },
  ];

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-zinc-950 text-white flex flex-col justify-center items-center overflow-hidden"
    >
      {/* ── Atmospheric background image (Unsplash) ────────────────────────── */}
      {/* Outer wrapper: handles entrance fade-in */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.8, ease: 'easeOut' }}
      >
        {/* Scroll wrapper: handles scroll opacity + scale */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: earthOpacity,
            scale: earthScale,
          }}
        >
          {/* Inner image: handles slow floating animation loop */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&w=1920&q=80)',
              opacity: 0.62,
              filter: 'brightness(1.25) contrast(1.1) saturate(1.2)',
              maskImage:
                'linear-gradient(180deg, transparent, black 15%, black 80%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(180deg, transparent, black 15%, black 80%, transparent 100%)',
              x: earthParallaxX,
              y: earthParallaxY,
            }}
            animate={shouldReduce ? {} : {
              scale: [1.10, 1.14, 1.10],
              rotate: [-1.5, 2, -1.5],
            }}
            transition={shouldReduce ? {} : {
              duration: 60,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Twinkling Space Stars Overlay */}
          <motion.div 
            className="absolute inset-0 z-0 pointer-events-none opacity-40"
            style={{
              x: starsParallaxX,
              y: starsParallaxY,
            }}
          >
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-[1.5px] h-[1.5px] rounded-full bg-white"
                style={{
                  top: `${(i * 17) % 100}%`,
                  left: `${(i * 23) % 100}%`,
                }}
                animate={{
                  opacity: [0.1, 0.9, 0.1],
                  scale: [0.8, 1.3, 0.8],
                }}
                transition={{
                  duration: 3.5 + (i % 5),
                  repeat: Infinity,
                  delay: (i * 0.4) % 6,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* Ambient Luminous Solar Flare/Bloom Pulse */}
          <motion.div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.06)_0%,transparent_60%)] pointer-events-none z-0"
            animate={{
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Futuristic Glowing Orbit Ring angled in 3D space */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full border border-white/10 pointer-events-none z-0"
            style={{
              boxShadow: "0 0 50px rgba(59,130,246,0.06)",
              rotateX: 65,
              rotateY: 25,
              x: ringParallaxX,
              y: ringParallaxY,
            }}
            animate={{
              rotateZ: [0, 360],
            }}
            transition={{
              duration: 90,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Cinematic Shooting Stars traversing the space background */}
          {[...Array(2)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[90px] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none z-0"
              style={{
                top: `${20 + i * 25}%`,
                left: "-15%",
                rotate: -28,
              }}
              animate={{
                left: ["-15%", "115%"],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                repeatDelay: 9 + i * 7,
                delay: i * 3.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Warm city-light bloom (radial gradient at bottom-center) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(245,158,11,0.18)_0%,transparent_70%)] pointer-events-none z-0" />

      {/* Cinematic edge vignette (cool blue/dark purple to black edges) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,47,73,0.1)_0%,rgba(15,23,42,0.2)_50%,rgba(9,9,11,0.45)_100%)] pointer-events-none z-0" />

      {/* ── Glassmorphism ambient glow orbs ───────────────────────────────── */}
      <div className="absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full bg-amber-300/[0.06] blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-blue-200/[0.05] blur-[110px] pointer-events-none z-0" />

      {/* ── Central Typography Stack ───────────────────────────────────────── */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-6xl px-6 pointer-events-none select-none"
        style={{
          y: heroY,
          opacity: heroOpacity,
          scale: heroScale,
        }}
      >

        {/* "Hi! I'm" — uppercase label, white/50 */}
        <motion.p
          className="text-sm font-sans tracking-[0.35em] text-white/50 mb-3 uppercase"
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          Hi! I&apos;m
        </motion.p>

        {/* "Geetanjali" — Cormorant Garamond italic, char-by-char, WHITE ──── */}
        <div aria-label="Geetanjali" style={{ perspective: '1200px' }}>
          {'Geetanjali'.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 80, rotateX: -65 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.45 + i * 0.055, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: 'inline-block',
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic',
                fontWeight: 600,
                fontSize: 'clamp(5rem, 14vw, 11rem)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
                transformOrigin: 'center bottom',
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        {/* Thin separator — draws from center */}
        <motion.div
          className="w-24 h-[1px] bg-white/20 my-6"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'center' }}
        />

        {/* "AI App Developer" — Syne, spaced caps, WHITE */}
        <motion.p
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 1.4, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(1.15rem, 3.2vw, 2rem)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            lineHeight: 1.2,
          }}
        >
          AI App Developer
        </motion.p>

        {/* "&" italic divider — Cormorant, white/30 */}
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ delay: 1.65, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontWeight: 300,
            fontSize: 'clamp(1rem, 2vw, 1.4rem)',
            color: '#FFFFFF',
            display: 'block',
            marginTop: '4px',
            marginBottom: '4px',
          }}
        >
          &amp;
        </motion.span>

        {/* "Agricultural Engineer" — Syne, spaced caps, WHITE */}
        <motion.p
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 1.8, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(1.15rem, 3.2vw, 2rem)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#FFFFFF',
            lineHeight: 1.2,
          }}
        >
          Agricultural Engineer
        </motion.p>

        {/* CTA Buttons — glassmorphism style (from reference) */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-10 pointer-events-auto"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.05, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Solid white pill — primary CTA */}
          <motion.a
            href="#projects"
            onClick={scrollTo('#projects')}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-100"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View My Work
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.a>

          {/* Glass pill — secondary CTA */}
          <motion.a
            href="#contact"
            onClick={scrollTo('#contact')}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/12 hover:border-white/25"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ── Left Sidebar: Line draw + Dots + Social Icons (white tones) ─────── */}
      <motion.div
        className="absolute left-6 lg:left-12 top-24 bottom-12 hidden md:flex flex-col items-center justify-between z-20 pointer-events-none"
        style={{
          y: sidebarY,
          opacity: sidebarOpacity,
        }}
      >

        {/* Vertical dot-line-dot */}
        <div className="flex flex-col items-center gap-0 w-full relative">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-white/50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4, type: 'spring', stiffness: 300 }}
          />
          <div className="w-[1px] h-[220px] overflow-hidden">
            <motion.div
              className="w-full h-full bg-white/20 origin-top"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.55, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-white/50"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.9, duration: 0.4, type: 'spring', stiffness: 300 }}
          />
        </div>

        {/* Social icons — staggered slide-in from left */}
        <div className="flex flex-col gap-6 text-white/50 pointer-events-auto mt-auto mb-2">
          {socials.map(({ href, Icon, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 + i * 0.14, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ x: 5, opacity: 1 }}
              className="transition-all duration-300"
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* ── Right Sidebar: Vertical Name + Glassmorphism Badge ───────────────── */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-end gap-12 z-[25]"
        style={{
          y: sidebarY,
          opacity: sidebarOpacity,
        }}
      >

        {/* "GEETANJALI" vertical text */}
        <motion.div
          className="font-mono text-[10px] text-white/25 uppercase tracking-[0.2em] transform -rotate-90 origin-right translate-x-[-12px] -translate-y-[80px] select-none"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          GEETANJALI
        </motion.div>

        {/* Glassmorphism honors badge — dark version */}
        <motion.a
          href="https://www.linkedin.com/in/rongali-geetanjali"
          target="_blank"
          rel="noopener noreferrer"
          className="border-l border-t border-b border-white/10 bg-white/[0.06] backdrop-blur-md py-5 px-3 flex flex-col items-center gap-2 hover:bg-white/10 transition-colors"
          style={{ width: '48px', borderTopLeftRadius: '6px', borderBottomLeftRadius: '6px' }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.95, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ x: -4 }}
        >
          <span className="font-serif font-black text-lg text-white tracking-tighter">w.</span>
          <div className="w-[1px] h-6 bg-white/15 my-1" />
          <span className="font-sans text-[8px] font-bold text-white/60 uppercase tracking-widest [writing-mode:vertical-lr]">
            Honors
          </span>
        </motion.a>
      </motion.div>

      {/* ── Animated Scroll Indicator ──────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-16 flex flex-col items-center gap-2 z-10 pointer-events-none select-none"
        style={{
          y: sidebarY,
          opacity: sidebarOpacity,
        }}
      >
        <ScrollIndicator />
      </motion.div>

      {/* ── Tilde Button — glassmorphism style ────────────────────────────── */}
      <motion.div
        className="absolute right-6 bottom-8 md:right-10 md:bottom-12 z-30 pointer-events-auto"
        style={{
          y: sidebarY,
          opacity: sidebarOpacity,
        }}
      >
        <motion.button
          initial={{ opacity: 0, scale: 0, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 2.5, duration: 0.6, type: 'spring', stiffness: 200, damping: 14 }}
          whileHover={{ scale: 1.12, rotate: 12 }}
          whileTap={{ scale: 0.88 }}
          className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/15 flex items-center justify-center font-sans font-bold text-xl md:text-2xl shadow-xl hover:bg-white/20 transition-colors cursor-pointer select-none"
          title="Creative Space"
        >
          ~
        </motion.button>
      </motion.div>

      {/* ── Bottom Curved Divider — blends into next dark section ─────────── */}
      <motion.div
        className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg className="relative block w-full h-[40px] md:h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C300,110 900,110 1200,0 L1200,120 L0,120 Z" fill="#0A0A0A" />
        </svg>
      </motion.div>
    </section>
  );
}
