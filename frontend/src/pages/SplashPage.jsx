import { useRef, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";
import { Play, ChevronDown, Network, Cpu, Shield, Globe, Check, Zap, Star, ArrowRight, Sparkles, CircuitBoard, Brain, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/App";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_f76df559-b1c1-4d2d-a245-384b0be5cf2a/artifacts/l39ivz8k_MAIN%20LOGO_3%40300x.png";

// Color palette
const colors = {
  bg: "#050505",
  surface: "#0F0F11",
  cyan: "#00E5FF",
  violet: "#7000FF",
  silver: "#EAEAEA",
  muted: "#66666E",
};

// Noise overlay for cinematic grain effect
const NoiseOverlay = () => (
  <div 
    className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
    }}
  />
);

// Neural grid background
const NeuralGrid = () => (
  <div 
    className="absolute inset-0 opacity-[0.03]"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
      `,
      backgroundSize: '60px 60px',
    }}
  />
);

// Glowing AI icon wrapper
const GlowIcon = ({ children, color = colors.cyan, size = "default" }) => {
  const sizeClasses = {
    small: "w-8 h-8",
    default: "w-12 h-12",
    large: "w-16 h-16",
  };
  
  return (
    <motion.div 
      className={`${sizeClasses[size]} rounded-xl bg-black/50 backdrop-blur-xl border border-white/10 flex items-center justify-center relative`}
      whileHover={{ scale: 1.1 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
      style={{ boxShadow: `0 0 30px ${color}40, inset 0 0 20px ${color}10` }}
    >
      <div style={{ color, filter: `drop-shadow(0 0 10px ${color})` }}>
        {children}
      </div>
    </motion.div>
  );
};

// Animated text reveal
const TextReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Stagger animation container
const StaggerContainer = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1, delayChildren: delay } }
      }}
    >
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } }
    }}
  >
    {children}
  </motion.div>
);

// Animated counter with pulsing dot
const Counter = ({ value, suffix = "", label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (isInView) {
      const num = parseInt(value.replace(/,/g, ''));
      let start = 0;
      const duration = 2000;
      const increment = num / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= num) {
          setCount(num);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);
  
  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'K';
    return num.toLocaleString();
  };
  
  return (
    <div ref={ref} className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <motion.div 
          className="w-2 h-2 rounded-full bg-[#00E5FF]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
          {label}
        </span>
      </div>
      <div className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
        {formatNumber(count)}{suffix}
      </div>
    </div>
  );
};

// Tracing beam border effect for premium card
const TracingBeam = ({ children }) => (
  <div className="relative p-[2px] rounded-2xl overflow-hidden">
    <motion.div
      className="absolute inset-0"
      style={{
        background: `linear-gradient(90deg, transparent, ${colors.cyan}, ${colors.violet}, transparent)`,
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
    />
    <div className="relative bg-[#0F0F11] rounded-2xl">
      {children}
    </div>
  </div>
);

// 3D Tilt card
const TiltCard = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  
  const handleMouse = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setRotateX(-y * 10);
    setRotateY(x * 10);
  };
  
  const reset = () => {
    setRotateX(0);
    setRotateY(0);
  };
  
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Horizontal scroll section
const HorizontalScroll = ({ children }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-55%"]);
  
  return (
    <section ref={targetRef} className="relative h-[100vh]">
      <div className="sticky top-0 h-[80vh] flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 pl-16">
          {children}
        </motion.div>
      </div>
    </section>
  );
};

// Film showcase cards data
const showcaseFilms = [
  { id: 1, title: "Neural Genesis", image: "https://images.pexels.com/photos/23384400/pexels-photo-23384400.jpeg", genre: "Sci-Fi" },
  { id: 2, title: "Midnight Protocol", image: "https://images.unsplash.com/photo-1707008441301-bc50ee81509c", genre: "Thriller" },
  { id: 3, title: "The Algorithm", image: "https://images.pexels.com/photos/33645190/pexels-photo-33645190.jpeg", genre: "Drama" },
  { id: 4, title: "Synthetic Dreams", image: "https://images.unsplash.com/photo-1643677841226-d6427625f118", genre: "Sci-Fi" },
  { id: 5, title: "Neon Horizon", image: "https://images.unsplash.com/photo-1699152503395-e508b8824ed1", genre: "Action" },
];

// ============== HERO SECTION ==============
const HeroSection = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  return (
    <motion.section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: colors.bg }}
    >
      {/* Background with circuit pattern */}
      <motion.div 
        className="absolute inset-0"
        style={{ y }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(https://images.pexels.com/photos/30547577/pexels-photo-30547577.jpeg)`,
            filter: 'brightness(0.15) saturate(0.8)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-transparent to-[#050505]" />
        <NeuralGrid />
      </motion.div>
      
      {/* Floating AI nodes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              background: i % 2 === 0 ? colors.cyan : colors.violet,
              boxShadow: `0 0 20px ${i % 2 === 0 ? colors.cyan : colors.violet}`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>
      
      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        style={{ opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <span 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00E5FF]/30 bg-black/40 backdrop-blur-xl text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            <Brain className="w-4 h-4" />
            AI-Powered Cinema Platform
          </span>
        </motion.div>
        
        {/* Main title */}
        <div className="mb-6">
          <TextReveal>
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-white"
              style={{ fontFamily: 'Unbounded, sans-serif' }}
            >
              BLOCK
            </h1>
          </TextReveal>
          <TextReveal delay={0.1}>
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase"
              style={{ 
                fontFamily: 'Unbounded, sans-serif',
                background: `linear-gradient(135deg, ${colors.cyan} 0%, ${colors.violet} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              MOON
            </h1>
          </TextReveal>
        </div>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-[#A0A0A5] max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          The future of independent cinema. Stream exclusive films, discover emerging talent, 
          and connect with the industry's most innovative creators.
        </motion.p>
        
        {/* Email signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <div className="relative w-full">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              data-testid="hero-email-input"
              className="w-full px-6 py-4 bg-black/50 backdrop-blur-xl border-b-2 border-white/20 focus:border-[#00E5FF] text-white placeholder-[#66666E] outline-none transition-colors"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#00E5FF] to-[#7000FF]"
              initial={{ width: 0 }}
              whileFocus={{ width: "100%" }}
            />
          </div>
          <motion.button
            onClick={() => navigate('/auth')}
            data-testid="hero-cta-button"
            className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-black whitespace-nowrap"
            style={{ 
              fontFamily: 'Manrope, sans-serif',
              background: `linear-gradient(135deg, ${colors.cyan} 0%, ${colors.violet} 100%)`,
              boxShadow: `0 0 30px ${colors.cyan}40`,
            }}
            whileHover={{ scale: 1.05, boxShadow: `0 0 40px ${colors.cyan}60` }}
            whileTap={{ scale: 0.98 }}
          >
            Start Free Trial
          </motion.button>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 text-[#66666E]">
          <span className="text-xs uppercase tracking-[0.2em]" style={{ fontFamily: 'Manrope, sans-serif' }}>Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </motion.div>
    </motion.section>
  );
};

// ============== STATS SECTION ==============
const StatsSection = () => (
  <section className="relative py-24 bg-[#050505] overflow-hidden">
    <NeuralGrid />
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        <Counter value="500" suffix="+" label="Films" />
        <Counter value="405000" suffix="" label="Active Viewers" />
        <Counter value="50" suffix="+" label="Awards" />
        <Counter value="120" suffix="+" label="Countries" />
      </div>
    </div>
  </section>
);

// ============== FILM SHOWCASE SECTION ==============
const FilmShowcaseSection = () => (
  <section className="relative bg-[#050505]">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <StaggerContainer>
        <StaggerItem>
          <span 
            className="text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Featured Collection
          </span>
        </StaggerItem>
        <StaggerItem>
          <h2 
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-4 mb-4"
            style={{ fontFamily: 'Unbounded, sans-serif' }}
          >
            Curated Cinema
          </h2>
        </StaggerItem>
        <StaggerItem>
          <p className="text-[#A0A0A5] text-lg max-w-xl" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Handpicked masterpieces from visionary filmmakers around the world.
          </p>
        </StaggerItem>
      </StaggerContainer>
    </div>
    
    <HorizontalScroll>
      {showcaseFilms.map((film, index) => (
        <TiltCard key={film.id} className="flex-shrink-0">
          <motion.div 
            className="relative w-[350px] h-[500px] rounded-2xl overflow-hidden group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <img 
              src={film.image} 
              alt={film.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* AI scan effect on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              <motion.div
                className="absolute left-0 right-0 h-[2px]"
                style={{ background: `linear-gradient(90deg, transparent, ${colors.cyan}, transparent)` }}
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            
            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <span 
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {film.genre}
              </span>
              <h3 
                className="text-2xl font-bold text-white mt-2"
                style={{ fontFamily: 'Unbounded, sans-serif' }}
              >
                {film.title}
              </h3>
              <motion.button
                className="mt-4 flex items-center gap-2 text-white"
                whileHover={{ x: 5 }}
              >
                <Play className="w-5 h-5" fill="white" />
                <span style={{ fontFamily: 'Manrope, sans-serif' }}>Watch Now</span>
              </motion.button>
            </div>
          </motion.div>
        </TiltCard>
      ))}
    </HorizontalScroll>
  </section>
);

// ============== FEATURES SECTION ==============
const FeaturesSection = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Instant Access",
      description: "Stream in 4K HDR with zero buffering. Our AI-optimized CDN delivers content at lightning speed.",
      color: colors.cyan,
      span: "md:col-span-8",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Platform",
      description: "Military-grade encryption protects your data and content.",
      color: colors.violet,
      span: "md:col-span-4",
    },
    {
      icon: <Network className="w-6 h-6" />,
      title: "Neural Recommendations",
      description: "Our AI learns your taste and curates personalized suggestions.",
      color: colors.cyan,
      span: "md:col-span-4",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Community",
      description: "Connect with filmmakers, writers, and cinema enthusiasts from 120+ countries.",
      color: colors.violet,
      span: "md:col-span-8",
    },
  ];
  
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden">
      <NeuralGrid />
      <div className="max-w-7xl mx-auto px-6">
        <StaggerContainer>
          <StaggerItem>
            <div className="text-center mb-16">
              <span 
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                Why Block Moon
              </span>
              <h2 
                className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-4"
                style={{ fontFamily: 'Unbounded, sans-serif' }}
              >
                Built for the Future
              </h2>
            </div>
          </StaggerItem>
        </StaggerContainer>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`${feature.span} group`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div 
                className="h-full p-8 rounded-2xl bg-black/40 backdrop-blur-2xl border border-white/10 hover:border-[#00E5FF]/30 transition-all duration-300"
                style={{ boxShadow: `0 0 0 0 ${feature.color}00` }}
              >
                <GlowIcon color={feature.color}>
                  {feature.icon}
                </GlowIcon>
                <h3 
                  className="text-2xl font-bold text-white mt-6 mb-3"
                  style={{ fontFamily: 'Unbounded, sans-serif' }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-[#A0A0A5] leading-relaxed"
                  style={{ fontFamily: 'Manrope, sans-serif' }}
                >
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============== PRICING SECTION ==============
const PricingSection = () => {
  const plans = [
    {
      name: "Basic",
      price: "$8.99",
      period: "/month",
      features: ["HD Streaming", "1 Device", "Basic Library", "Email Support"],
      featured: false,
    },
    {
      name: "Premium",
      price: "$15.99",
      period: "/month",
      features: ["4K HDR Streaming", "4 Devices", "Full Library", "Priority Support", "Offline Downloads", "Exclusive Premieres"],
      featured: true,
    },
    {
      name: "Industry",
      price: "$49.99",
      period: "/month",
      features: ["Everything in Premium", "Screenplay Access", "Producer Tools", "Writer Portal", "Early Submissions", "API Access"],
      featured: false,
    },
  ];
  
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden">
      <NeuralGrid />
      <div className="max-w-7xl mx-auto px-6">
        <StaggerContainer>
          <StaggerItem>
            <div className="text-center mb-16">
              <span 
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                Pricing
              </span>
              <h2 
                className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-4"
                style={{ fontFamily: 'Unbounded, sans-serif' }}
              >
                Choose Your Plan
              </h2>
            </div>
          </StaggerItem>
        </StaggerContainer>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={plan.featured ? "md:scale-105 md:-mt-4 md:mb-4" : ""}
            >
              {plan.featured ? (
                <TracingBeam>
                  <PricingCard plan={plan} featured />
                </TracingBeam>
              ) : (
                <div className="h-full p-[1px] rounded-2xl bg-white/10">
                  <PricingCard plan={plan} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingCard = ({ plan, featured = false }) => (
  <div 
    className={`h-full p-8 rounded-2xl ${featured ? 'bg-gradient-to-b from-[#7000FF]/10 to-[#00E5FF]/10' : 'bg-[#0F0F11]'}`}
  >
    {featured && (
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-[#00E5FF]" />
        <span 
          className="text-xs font-bold uppercase tracking-[0.2em] text-[#00E5FF]"
          style={{ fontFamily: 'JetBrains Mono, monospace' }}
        >
          Most Popular
        </span>
      </div>
    )}
    <h3 
      className="text-2xl font-bold text-white mb-2"
      style={{ fontFamily: 'Unbounded, sans-serif' }}
    >
      {plan.name}
    </h3>
    <div className="flex items-baseline gap-1 mb-6">
      <span 
        className="text-5xl font-black text-white"
        style={{ fontFamily: 'JetBrains Mono, monospace' }}
      >
        {plan.price}
      </span>
      <span className="text-[#66666E]" style={{ fontFamily: 'Manrope, sans-serif' }}>
        {plan.period}
      </span>
    </div>
    <ul className="space-y-4 mb-8">
      {plan.features.map((feature, i) => (
        <li key={i} className="flex items-center gap-3">
          <div 
            className="w-5 h-5 rounded-full flex items-center justify-center"
            style={{ background: featured ? colors.cyan : 'rgba(255,255,255,0.1)' }}
          >
            <Check className={`w-3 h-3 ${featured ? 'text-black' : 'text-white'}`} />
          </div>
          <span className="text-[#EAEAEA]" style={{ fontFamily: 'Manrope, sans-serif' }}>
            {feature}
          </span>
        </li>
      ))}
    </ul>
    <motion.button
      data-testid={`pricing-${plan.name.toLowerCase()}-button`}
      className={`w-full py-4 rounded-full font-bold ${featured ? 'text-black' : 'text-white border border-white/20'}`}
      style={{ 
        fontFamily: 'Manrope, sans-serif',
        background: featured ? `linear-gradient(135deg, ${colors.cyan} 0%, ${colors.violet} 100%)` : 'transparent',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      Get Started
    </motion.button>
  </div>
);

// ============== CTA SECTION ==============
const CTASection = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden">
      <NeuralGrid />
      
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[100px]"
        style={{ background: colors.cyan, left: '-10%', top: '50%', transform: 'translateY(-50%)' }}
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[100px]"
        style={{ background: colors.violet, right: '-10%', top: '50%', transform: 'translateY(-50%)' }}
        animate={{ x: [0, -50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
      />
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <StaggerContainer>
          <StaggerItem>
            <GlowIcon size="large" color={colors.cyan}>
              <CircuitBoard className="w-8 h-8" />
            </GlowIcon>
          </StaggerItem>
          <StaggerItem>
            <h2 
              className="text-4xl md:text-6xl font-bold tracking-tight text-white mt-8 mb-6"
              style={{ fontFamily: 'Unbounded, sans-serif' }}
            >
              Ready to Experience
              <br />
              <span style={{ color: colors.cyan }}>The Future?</span>
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p 
              className="text-xl text-[#A0A0A5] mb-10 max-w-2xl mx-auto"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Join thousands of filmmakers and cinema enthusiasts who are already part of the revolution.
            </p>
          </StaggerItem>
          <StaggerItem>
            <motion.button
              onClick={() => navigate('/auth')}
              data-testid="cta-start-button"
              className="px-10 py-5 rounded-full font-bold text-black text-lg inline-flex items-center gap-3"
              style={{ 
                fontFamily: 'Manrope, sans-serif',
                background: `linear-gradient(135deg, ${colors.cyan} 0%, ${colors.violet} 100%)`,
                boxShadow: `0 0 40px ${colors.cyan}40`,
              }}
              whileHover={{ scale: 1.05, boxShadow: `0 0 60px ${colors.cyan}60` }}
              whileTap={{ scale: 0.98 }}
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
};

// ============== FOOTER ==============
const Footer = () => (
  <footer className="relative py-16 bg-[#050505] border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img src={LOGO_URL} alt="Block Moon" className="h-10 w-auto" />
          <span 
            className="text-white font-bold text-xl"
            style={{ fontFamily: 'Unbounded, sans-serif' }}
          >
            BLOCK MOON
          </span>
        </div>
        
        <div className="flex items-center gap-8">
          <Link to="/films" className="text-[#A0A0A5] hover:text-[#00E5FF] transition-colors" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Films
          </Link>
          <Link to="/trailers" className="text-[#A0A0A5] hover:text-[#00E5FF] transition-colors" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Trailers
          </Link>
          <Link to="/screenplays" className="text-[#A0A0A5] hover:text-[#00E5FF] transition-colors" style={{ fontFamily: 'Manrope, sans-serif' }}>
            Screenplays
          </Link>
          <Link to="/about" className="text-[#A0A0A5] hover:text-[#00E5FF] transition-colors" style={{ fontFamily: 'Manrope, sans-serif' }}>
            About
          </Link>
        </div>
        
        <p className="text-[#66666E] text-sm" style={{ fontFamily: 'Manrope, sans-serif' }}>
          © 2025 Block Moon Studio. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

// ============== MAIN SPLASH PAGE ==============
const SplashPage = () => {
  return (
    <div className="bg-[#050505] min-h-screen overflow-x-hidden">
      <NoiseOverlay />
      <HeroSection />
      <StatsSection />
      <FilmShowcaseSection />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default SplashPage;
