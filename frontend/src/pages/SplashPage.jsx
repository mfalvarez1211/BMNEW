import { useRef, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";
import { Play, ChevronDown, Network, Cpu, Shield, Globe, Check, Zap, Star, ArrowRight, Sparkles, Film, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/App";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_f76df559-b1c1-4d2d-a245-384b0be5cf2a/artifacts/l39ivz8k_MAIN%20LOGO_3%40300x.png";

// Gold color palette matching the logo
const colors = {
  bg: "#0A0A0A",
  surface: "#111111",
  gold: "#C9A961",
  goldLight: "#E5D4A1",
  goldDark: "#8B6914",
  cream: "#F5F0E1",
  silver: "#C0C0C0",
  muted: "#666666",
};

// Film grain overlay
const FilmGrain = () => (
  <div 
    className="fixed inset-0 pointer-events-none z-50 opacity-[0.04]"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
    }}
  />
);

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

// Animated counter
const Counter = ({ value, suffix = "", label, icon: Icon }) => {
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
    <motion.div 
      ref={ref} 
      className="text-center group"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex justify-center mb-4">
        <div 
          className="w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300"
          style={{ 
            borderColor: colors.gold,
            background: `linear-gradient(135deg, ${colors.gold}15, transparent)`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color: colors.gold }} />
        </div>
      </div>
      <div 
        className="text-5xl md:text-6xl font-bold mb-2"
        style={{ 
          fontFamily: 'Bebas Neue, sans-serif',
          color: colors.cream,
          letterSpacing: '0.02em',
        }}
      >
        {formatNumber(count)}{suffix}
      </div>
      <div 
        className="text-sm uppercase tracking-[0.2em]"
        style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
      >
        {label}
      </div>
    </motion.div>
  );
};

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
  { id: 1, title: "ECHOES OF ETERNITY", image: "https://images.pexels.com/photos/23384400/pexels-photo-23384400.jpeg", genre: "Drama", year: "2024" },
  { id: 2, title: "MIDNIGHT REQUIEM", image: "https://images.unsplash.com/photo-1707008441301-bc50ee81509c", genre: "Thriller", year: "2024" },
  { id: 3, title: "THE LAST HORIZON", image: "https://images.pexels.com/photos/33645190/pexels-photo-33645190.jpeg", genre: "Sci-Fi", year: "2024" },
  { id: 4, title: "SHADOWS WITHIN", image: "https://images.unsplash.com/photo-1643677841226-d6427625f118", genre: "Mystery", year: "2024" },
  { id: 5, title: "GOLDEN HOUR", image: "https://images.unsplash.com/photo-1699152503395-e508b8824ed1", genre: "Action", year: "2024" },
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
      {/* Background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920)`,
            filter: 'brightness(0.2) sepia(0.3)',
          }}
        />
        <div 
          className="absolute inset-0"
          style={{ 
            background: `radial-gradient(ellipse at center, transparent 0%, ${colors.bg} 70%)`,
          }}
        />
        {/* Gold accent lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)` }} />
          <div className="absolute top-3/4 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)` }} />
        </div>
      </motion.div>
      
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
        style={{ opacity }}
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8"
        >
          <img src={LOGO_URL} alt="Block Moon" className="h-24 md:h-32 w-auto mx-auto" />
        </motion.div>
        
        {/* Main title */}
        <div className="mb-8">
          <TextReveal>
            <h1 
              className="text-7xl md:text-[10rem] lg:text-[12rem] leading-none tracking-tight"
              style={{ 
                fontFamily: 'Bebas Neue, sans-serif',
                color: colors.cream,
                textShadow: `0 0 80px ${colors.gold}30`,
              }}
            >
              BLOCK MOON
            </h1>
          </TextReveal>
          <TextReveal delay={0.1}>
            <div 
              className="text-2xl md:text-4xl tracking-[0.5em] mt-2"
              style={{ 
                fontFamily: 'Bebas Neue, sans-serif',
                background: `linear-gradient(90deg, ${colors.goldDark}, ${colors.gold}, ${colors.goldLight}, ${colors.gold}, ${colors.goldDark})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              STUDIO
            </div>
          </TextReveal>
        </div>
        
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          style={{ color: colors.silver, fontFamily: 'Outfit, sans-serif', fontWeight: 300 }}
        >
          Where independent cinema meets innovation. Stream exclusive films, 
          discover emerging talent, and join the future of storytelling.
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            onClick={() => navigate('/auth')}
            data-testid="hero-cta-button"
            className="px-10 py-4 text-lg font-semibold tracking-wider uppercase"
            style={{ 
              fontFamily: 'Space Grotesk, sans-serif',
              background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldLight})`,
              color: colors.bg,
              boxShadow: `0 0 40px ${colors.gold}40`,
            }}
            whileHover={{ scale: 1.05, boxShadow: `0 0 60px ${colors.gold}60` }}
            whileTap={{ scale: 0.98 }}
          >
            Start Free Trial
          </motion.button>
          <motion.button
            onClick={() => navigate('/films')}
            className="px-10 py-4 text-lg font-semibold tracking-wider uppercase border-2 flex items-center gap-3"
            style={{ 
              fontFamily: 'Space Grotesk, sans-serif',
              borderColor: colors.gold,
              color: colors.gold,
            }}
            whileHover={{ backgroundColor: `${colors.gold}15` }}
            whileTap={{ scale: 0.98 }}
          >
            <Play className="w-5 h-5" fill={colors.gold} />
            Browse Films
          </motion.button>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2" style={{ color: colors.gold }}>
          <span className="text-xs uppercase tracking-[0.3em]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Explore</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </motion.div>
      
      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2" style={{ borderColor: `${colors.gold}40` }} />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2" style={{ borderColor: `${colors.gold}40` }} />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2" style={{ borderColor: `${colors.gold}40` }} />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2" style={{ borderColor: `${colors.gold}40` }} />
    </motion.section>
  );
};

// ============== STATS SECTION ==============
const StatsSection = () => (
  <section className="relative py-24" style={{ backgroundColor: colors.bg }}>
    {/* Decorative line */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24" style={{ background: `linear-gradient(to bottom, transparent, ${colors.gold}, transparent)` }} />
    
    <div className="max-w-6xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        <Counter value="500" suffix="+" label="Films" icon={Film} />
        <Counter value="405000" suffix="" label="Active Viewers" icon={Users} />
        <Counter value="50" suffix="+" label="Awards" icon={Award} />
        <Counter value="120" suffix="+" label="Countries" icon={Globe} />
      </div>
    </div>
  </section>
);

// ============== FILM SHOWCASE SECTION ==============
const FilmShowcaseSection = () => (
  <section className="relative" style={{ backgroundColor: colors.bg }}>
    <div className="max-w-6xl mx-auto px-6 py-16">
      <StaggerContainer>
        <StaggerItem>
          <span 
            className="text-sm uppercase tracking-[0.3em]"
            style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Now Streaming
          </span>
        </StaggerItem>
        <StaggerItem>
          <h2 
            className="text-5xl md:text-7xl mt-4 mb-4"
            style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream }}
          >
            FEATURED COLLECTION
          </h2>
        </StaggerItem>
        <StaggerItem>
          <p style={{ color: colors.silver, fontFamily: 'Outfit, sans-serif', fontWeight: 300 }} className="text-lg max-w-xl">
            Handpicked masterpieces from visionary filmmakers around the world.
          </p>
        </StaggerItem>
      </StaggerContainer>
    </div>
    
    <HorizontalScroll>
      {showcaseFilms.map((film, index) => (
        <TiltCard key={film.id} className="flex-shrink-0">
          <motion.div 
            className="relative w-[320px] h-[480px] overflow-hidden group cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{ 
              border: `1px solid ${colors.gold}30`,
            }}
          >
            <img 
              src={film.image} 
              alt={film.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              style={{ filter: 'sepia(0.1)' }}
            />
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `linear-gradient(to top, ${colors.bg}, transparent)` }}
            />
            
            {/* Gold corner accents on hover */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: colors.gold }} />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: colors.gold }} />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <div className="flex items-center gap-3 mb-2">
                <span 
                  className="text-xs uppercase tracking-[0.2em]"
                  style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {film.genre}
                </span>
                <span style={{ color: colors.muted }}>•</span>
                <span className="text-xs" style={{ color: colors.silver, fontFamily: 'Space Grotesk, sans-serif' }}>
                  {film.year}
                </span>
              </div>
              <h3 
                className="text-2xl"
                style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream }}
              >
                {film.title}
              </h3>
              <motion.button
                className="mt-4 flex items-center gap-2 uppercase text-sm tracking-wider"
                style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
                whileHover={{ x: 5 }}
              >
                <Play className="w-4 h-4" fill={colors.gold} />
                Watch Now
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
      icon: <Zap className="w-7 h-7" />,
      title: "INSTANT ACCESS",
      description: "Stream in stunning 4K HDR with zero buffering. Our optimized network delivers content at lightning speed.",
    },
    {
      icon: <Shield className="w-7 h-7" />,
      title: "SECURE PLATFORM",
      description: "Military-grade encryption protects your data and premium content.",
    },
    {
      icon: <Network className="w-7 h-7" />,
      title: "SMART CURATION",
      description: "Personalized recommendations based on your unique taste in cinema.",
    },
    {
      icon: <Globe className="w-7 h-7" />,
      title: "GLOBAL COMMUNITY",
      description: "Connect with filmmakers and cinema enthusiasts from 120+ countries.",
    },
  ];
  
  return (
    <section className="relative py-32" style={{ backgroundColor: colors.surface }}>
      <div className="max-w-6xl mx-auto px-6">
        <StaggerContainer>
          <StaggerItem>
            <div className="text-center mb-20">
              <span 
                className="text-sm uppercase tracking-[0.3em]"
                style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Why Choose Us
              </span>
              <h2 
                className="text-5xl md:text-7xl mt-4"
                style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream }}
              >
                THE BLOCK MOON DIFFERENCE
              </h2>
            </div>
          </StaggerItem>
        </StaggerContainer>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div 
                className="h-full p-8 transition-all duration-300 border"
                style={{ 
                  backgroundColor: colors.bg,
                  borderColor: `${colors.gold}20`,
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = `${colors.gold}60`}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = `${colors.gold}20`}
              >
                <div 
                  className="w-16 h-16 flex items-center justify-center mb-6 border"
                  style={{ borderColor: colors.gold, color: colors.gold }}
                >
                  {feature.icon}
                </div>
                <h3 
                  className="text-2xl mb-4"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream, letterSpacing: '0.05em' }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: colors.silver, fontFamily: 'Outfit, sans-serif', fontWeight: 300, lineHeight: 1.7 }}>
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
      name: "BASIC",
      price: "$8.99",
      period: "/month",
      features: ["HD Streaming", "1 Device", "Basic Library", "Email Support"],
      featured: false,
    },
    {
      name: "PREMIUM",
      price: "$15.99",
      period: "/month",
      features: ["4K HDR Streaming", "4 Devices", "Full Library", "Priority Support", "Offline Downloads", "Exclusive Premieres"],
      featured: true,
    },
    {
      name: "INDUSTRY",
      price: "$49.99",
      period: "/month",
      features: ["Everything in Premium", "Screenplay Access", "Producer Tools", "Writer Portal", "Early Submissions", "API Access"],
      featured: false,
    },
  ];
  
  return (
    <section className="relative py-32" style={{ backgroundColor: colors.bg }}>
      <div className="max-w-6xl mx-auto px-6">
        <StaggerContainer>
          <StaggerItem>
            <div className="text-center mb-20">
              <span 
                className="text-sm uppercase tracking-[0.3em]"
                style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
              >
                Membership
              </span>
              <h2 
                className="text-5xl md:text-7xl mt-4"
                style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream }}
              >
                CHOOSE YOUR PLAN
              </h2>
            </div>
          </StaggerItem>
        </StaggerContainer>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={plan.featured ? "md:-mt-6 md:mb-6" : ""}
            >
              <div 
                className="h-full p-8 border relative overflow-hidden"
                style={{ 
                  backgroundColor: plan.featured ? colors.surface : colors.bg,
                  borderColor: plan.featured ? colors.gold : `${colors.gold}30`,
                }}
              >
                {plan.featured && (
                  <>
                    {/* Gold corner accents for featured */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2" style={{ borderColor: colors.gold }} />
                    <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2" style={{ borderColor: colors.gold }} />
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2" style={{ borderColor: colors.gold }} />
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2" style={{ borderColor: colors.gold }} />
                    
                    <div className="flex items-center gap-2 mb-6">
                      <Sparkles className="w-4 h-4" style={{ color: colors.gold }} />
                      <span 
                        className="text-xs uppercase tracking-[0.2em]"
                        style={{ color: colors.gold, fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        Most Popular
                      </span>
                    </div>
                  </>
                )}
                
                <h3 
                  className="text-3xl mb-2"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream, letterSpacing: '0.1em' }}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span 
                    className="text-5xl"
                    style={{ fontFamily: 'Bebas Neue, sans-serif', color: plan.featured ? colors.gold : colors.cream }}
                  >
                    {plan.price}
                  </span>
                  <span style={{ color: colors.muted, fontFamily: 'Outfit, sans-serif' }}>
                    {plan.period}
                  </span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 flex-shrink-0" style={{ color: colors.gold }} />
                      <span style={{ color: colors.silver, fontFamily: 'Outfit, sans-serif' }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  data-testid={`pricing-${plan.name.toLowerCase()}-button`}
                  className="w-full py-4 uppercase text-sm tracking-widest font-semibold"
                  style={{ 
                    fontFamily: 'Space Grotesk, sans-serif',
                    background: plan.featured ? `linear-gradient(135deg, ${colors.gold}, ${colors.goldLight})` : 'transparent',
                    color: plan.featured ? colors.bg : colors.gold,
                    border: plan.featured ? 'none' : `2px solid ${colors.gold}`,
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============== CTA SECTION ==============
const CTASection = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative py-32 overflow-hidden" style={{ backgroundColor: colors.surface }}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute h-px w-full"
            style={{ 
              top: `${i * 10}%`,
              background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
            }}
          />
        ))}
      </div>
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <StaggerContainer>
          <StaggerItem>
            <img src={LOGO_URL} alt="Block Moon" className="h-16 w-auto mx-auto mb-8 opacity-60" />
          </StaggerItem>
          <StaggerItem>
            <h2 
              className="text-5xl md:text-7xl mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream }}
            >
              READY TO BEGIN?
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p 
              className="text-xl mb-12 max-w-2xl mx-auto"
              style={{ color: colors.silver, fontFamily: 'Outfit, sans-serif', fontWeight: 300 }}
            >
              Join thousands of filmmakers and cinema enthusiasts who are already part of the Block Moon community.
            </p>
          </StaggerItem>
          <StaggerItem>
            <motion.button
              onClick={() => navigate('/auth')}
              data-testid="cta-start-button"
              className="px-12 py-5 text-lg uppercase tracking-widest font-semibold inline-flex items-center gap-4"
              style={{ 
                fontFamily: 'Space Grotesk, sans-serif',
                background: `linear-gradient(135deg, ${colors.gold}, ${colors.goldLight})`,
                color: colors.bg,
                boxShadow: `0 0 60px ${colors.gold}40`,
              }}
              whileHover={{ scale: 1.05, boxShadow: `0 0 80px ${colors.gold}60` }}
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
  <footer className="relative py-16 border-t" style={{ backgroundColor: colors.bg, borderColor: `${colors.gold}20` }}>
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img src={LOGO_URL} alt="Block Moon" className="h-10 w-auto" />
          <span 
            className="text-xl tracking-wider"
            style={{ fontFamily: 'Bebas Neue, sans-serif', color: colors.cream }}
          >
            BLOCK MOON STUDIO
          </span>
        </div>
        
        <div className="flex items-center gap-8">
          {['Films', 'Trailers', 'Screenplays', 'About'].map((item) => (
            <Link 
              key={item}
              to={`/${item.toLowerCase()}`} 
              className="text-sm uppercase tracking-wider transition-colors"
              style={{ color: colors.silver, fontFamily: 'Space Grotesk, sans-serif' }}
              onMouseEnter={(e) => e.target.style.color = colors.gold}
              onMouseLeave={(e) => e.target.style.color = colors.silver}
            >
              {item}
            </Link>
          ))}
        </div>
        
        <p className="text-sm" style={{ color: colors.muted, fontFamily: 'Outfit, sans-serif' }}>
          © 2025 Block Moon Studio
        </p>
      </div>
    </div>
  </footer>
);

// ============== MAIN SPLASH PAGE ==============
const SplashPage = () => {
  return (
    <div style={{ backgroundColor: colors.bg }} className="min-h-screen overflow-x-hidden">
      <FilmGrain />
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
