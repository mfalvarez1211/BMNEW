import { useRef, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";
import { Play, ChevronRight, ChevronDown, Film, Users, Award, Globe, Check, Sparkles, Zap, Shield, Star, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/App";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_f76df559-b1c1-4d2d-a245-384b0be5cf2a/artifacts/l39ivz8k_MAIN%20LOGO_3%40300x.png";

// Magnetic button effect
const MagneticButton = ({ children, className, ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - left - width / 2) * 0.15;
    const y = (clientY - top - height / 2) * 0.15;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Text reveal animation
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

// Stagger container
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
const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (isInView) {
      const num = parseInt(value);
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
  
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

// Parallax wrapper
const Parallax = ({ children, speed = 0.5 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);
  
  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
};

// Horizontal scroll section
const HorizontalScroll = ({ children }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  
  return (
    <section ref={targetRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 pl-16">
          {children}
        </motion.div>
      </div>
    </section>
  );
};

// Card 3D tilt effect
const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouse = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    setRotateX((y - 0.5) * -20);
    setRotateY((x - 0.5) * 20);
  };

  const reset = () => { setRotateX(0); setRotateY(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const SplashPage = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  useEffect(() => {
    if (user) navigate("/films");
  }, [user, navigate]);

  const handleGetStarted = (e) => {
    e.preventDefault();
    navigate("/auth?mode=register" + (email ? "&email=" + encodeURIComponent(email) : ""));
  };

  const films = [
    { title: "Echoes of the Void", genre: "Sci-Fi", rating: 9.2, img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80" },
    { title: "Midnight Serenade", genre: "Drama", rating: 8.8, img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80" },
    { title: "The Last Horizon", genre: "Adventure", rating: 9.0, img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80" },
    { title: "Crimson Dawn", genre: "Thriller", rating: 8.5, img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80" },
    { title: "Silent Echoes", genre: "Mystery", rating: 8.9, img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=80" },
  ];

  return (
    <div className="bg-[#030303] text-white overflow-x-hidden">
      {/* Progress bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] origin-left z-50" style={{ scaleX }} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%]"
            style={{
              background: "radial-gradient(circle at 30% 30%, rgba(201,169,97,0.15) 0%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(201,169,97,0.1) 0%, transparent 50%)"
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#C9A961] rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}

        {/* Header */}
        <motion.header
          className="fixed top-0 left-0 right-0 z-40 px-8 md:px-16 py-6"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <img src={LOGO_URL} alt="Block Moon Studio" className="h-12 md:h-14" />
            <nav className="hidden md:flex items-center gap-8">
              {["Films", "Trailers", "Screenplays"].map((item, i) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  className="text-sm text-slate-400 hover:text-[#C9A961] transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9A961] group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </nav>
            <MagneticButton>
              <Link to="/auth">
                <Button className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-6 py-2 rounded-full font-semibold">
                  Sign In
                </Button>
              </Link>
            </MagneticButton>
          </div>
        </motion.header>

        {/* Hero content */}
        <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[#C9A961] text-sm font-medium mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Sparkles className="w-4 h-4" />
              Stream 500+ Premium Films
            </motion.span>

            <TextReveal delay={0.4}>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tight mb-8">
                CINEMA
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A961] via-[#E8D5A3] to-[#C9A961] animate-gradient">
                  REIMAGINED
                </span>
              </h1>
            </TextReveal>

            <motion.p
              className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Bold independent films. Exclusive trailers. A marketplace for tomorrow's blockbusters.
            </motion.p>

            <motion.form
              onSubmit={handleGetStarted}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#C9A961]/50 backdrop-blur-sm"
              />
              <MagneticButton>
                <Button type="submit" className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-4 rounded-full font-bold text-lg group">
                  Start Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </MagneticButton>
            </motion.form>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-slate-500 uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-6 h-6 text-[#C9A961]" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-32 px-8 md:px-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C9A961]/5 to-transparent" />
        <div className="max-w-6xl mx-auto">
          <StaggerContainer>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { icon: Film, value: "500", suffix: "+", label: "Films" },
                { icon: Users, value: "1000000", suffix: "+", label: "Viewers" },
                { icon: Award, value: "50", suffix: "+", label: "Awards" },
                { icon: Globe, value: "120", suffix: "+", label: "Countries" },
              ].map((stat) => (
                <StaggerItem key={stat.label}>
                  <motion.div
                    className="text-center group cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-[#C9A961]/20 to-[#C9A961]/5 flex items-center justify-center border border-[#C9A961]/20 group-hover:border-[#C9A961]/50 transition-colors"
                      whileHover={{ rotate: 5 }}
                    >
                      <stat.icon className="w-9 h-9 text-[#C9A961]" />
                    </motion.div>
                    <p className="text-5xl md:text-6xl font-black text-white mb-2">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-slate-500 text-lg">{stat.label}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Horizontal Film Showcase */}
      <HorizontalScroll>
        {films.map((film, i) => (
          <TiltCard key={film.title} className="flex-shrink-0">
            <motion.div
              className="w-[400px] group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="relative rounded-3xl overflow-hidden bg-[#111] border border-white/10 group-hover:border-[#C9A961]/30 transition-colors">
                <div className="aspect-[3/4] relative">
                  <img src={film.img} alt={film.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="w-20 h-20 rounded-full bg-[#C9A961] flex items-center justify-center">
                      <Play className="w-8 h-8 text-black fill-black ml-1" />
                    </div>
                  </motion.div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#C9A961] fill-[#C9A961]" />
                    <span className="text-white font-bold">{film.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-[#C9A961] text-sm font-medium">{film.genre}</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{film.title}</h3>
                </div>
              </div>
            </motion.div>
          </TiltCard>
        ))}
      </HorizontalScroll>

      {/* Features Section */}
      <section className="py-32 px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <TextReveal>
              <span className="text-[#C9A961] text-sm font-medium uppercase tracking-widest">Features</span>
            </TextReveal>
            <TextReveal delay={0.1}>
              <h2 className="text-5xl md:text-7xl font-black mt-4">Why Block Moon</h2>
            </TextReveal>
          </div>

          <StaggerContainer delay={0.2}>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Instant Access", desc: "Stream instantly on any device with zero buffering." },
                { icon: Shield, title: "Secure Platform", desc: "Bank-level encryption protects your data always." },
                { icon: Sparkles, title: "Curated Content", desc: "Hand-picked films from award-winning creators." },
              ].map((feature) => (
                <StaggerItem key={feature.title}>
                  <TiltCard className="h-full">
                    <motion.div
                      className="relative h-full bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/10 rounded-3xl p-10 group hover:border-[#C9A961]/30 transition-all"
                      whileHover={{ y: -10 }}
                    >
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#C9A961]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                      <div className="relative">
                        <motion.div
                          className="w-16 h-16 rounded-2xl bg-[#C9A961]/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform"
                          whileHover={{ rotate: 10 }}
                        >
                          <feature.icon className="w-8 h-8 text-[#C9A961]" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                        <p className="text-slate-400 text-lg leading-relaxed">{feature.desc}</p>
                      </div>
                    </motion.div>
                  </TiltCard>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 px-8 md:px-16 relative">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-20">
            <TextReveal>
              <h2 className="text-5xl md:text-7xl font-black">Simple Pricing</h2>
            </TextReveal>
          </div>

          <StaggerContainer delay={0.2}>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Basic", price: "8.99", features: ["HD Streaming", "1 Device", "Unlimited Films"] },
                { name: "Premium", price: "15.99", popular: true, features: ["4K + HDR", "4 Devices", "Downloads", "Early Access"] },
                { name: "Industry", price: "49.99", features: ["All Premium", "Screenplay Access", "Producer Tools"] },
              ].map((plan) => (
                <StaggerItem key={plan.name}>
                  <motion.div
                    className={`relative rounded-3xl p-8 ${plan.popular ? "bg-gradient-to-br from-[#C9A961]/20 to-[#C9A961]/5 border-2 border-[#C9A961]" : "bg-[#111] border border-white/10"}`}
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {plan.popular && (
                      <motion.span
                        className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C9A961] text-black px-4 py-1 rounded-full text-sm font-bold"
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Popular
                      </motion.span>
                    )}
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-8">
                      <span className="text-5xl font-black text-[#C9A961]">${plan.price}</span>
                      <span className="text-slate-500">/mo</span>
                    </div>
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-slate-300">
                          <Check className="w-5 h-5 text-[#C9A961]" />{f}
                        </li>
                      ))}
                    </ul>
                    <MagneticButton className="w-full">
                      <Link to="/auth?mode=register" className="block">
                        <Button className={`w-full py-4 rounded-full font-semibold ${plan.popular ? "bg-[#C9A961] text-black hover:bg-[#D4B872]" : "bg-white/10 hover:bg-white/20"}`}>
                          Start Free
                        </Button>
                      </Link>
                    </MagneticButton>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-8 md:px-16 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at 50% 50%, rgba(201,169,97,0.15) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <div className="max-w-4xl mx-auto text-center relative">
          <Parallax speed={-0.3}>
            <TextReveal>
              <h2 className="text-5xl md:text-8xl font-black mb-8">Ready?</h2>
            </TextReveal>
          </Parallax>
          <motion.p
            className="text-xl text-slate-400 mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Join millions of film lovers worldwide.
          </motion.p>
          <MagneticButton>
            <Link to="/auth?mode=register">
              <Button className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-12 py-6 rounded-full font-bold text-xl">
                Start Watching
              </Button>
            </Link>
          </MagneticButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 md:px-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <img src={LOGO_URL} alt="Block Moon Studio" className="h-10" />
          <p className="text-slate-600 text-sm">© 2025 Block Moon Studio</p>
          <div className="flex gap-8">
            {["Terms", "Privacy", "Contact"].map((link) => (
              <Link key={link} to={`/${link.toLowerCase()}`} className="text-slate-500 hover:text-[#C9A961] text-sm transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 4s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default SplashPage;
