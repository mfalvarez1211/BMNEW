import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText, Search, Filter, DollarSign, Clock, User, ChevronDown, Sparkles, Lock, Star, BookOpen } from "lucide-react";
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const TextReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div initial={{ y: "100%" }} animate={isInView ? { y: 0 } : { y: "100%" }} transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}>
        {children}
      </motion.div>
    </div>
  );
};

const StaggerContainer = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}>
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children }) => (
  <motion.div variants={{ hidden: { opacity: 0, y: 40, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } } }}>
    {children}
  </motion.div>
);

const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const handleMouse = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setRotateX(((e.clientY - top) / height - 0.5) * -10);
    setRotateY(((e.clientX - left) / width - 0.5) * 10);
  };
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={() => { setRotateX(0); setRotateY(0); }} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className={className}>
      {children}
    </motion.div>
  );
};

const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const num = parseInt(value);
      const increment = num / 60;
      const timer = setInterval(() => {
        start += increment;
        if (start >= num) { setCount(num); clearInterval(timer); }
        else { setCount(Math.floor(start)); }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const ScreenplaysPage = () => {
  const [screenplays, setScreenplays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const genres = ["All", "Drama", "Thriller", "Comedy", "Sci-Fi", "Action", "Horror", "Romance"];
  const formats = ["All", "Feature Film", "TV Pilot", "Short Film", "Limited Series"];

  useEffect(() => { fetchScreenplays(); }, []);

  const fetchScreenplays = async () => {
    try {
      const res = await axios.get(`${API}/screenplays`);
      setScreenplays(res.data);
    } catch (error) { console.error("Error:", error); }
    finally { setLoading(false); }
  };

  const filteredScreenplays = screenplays.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || s.logline?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "All" || s.genre === selectedGenre;
    const matchesFormat = selectedFormat === "All" || s.format === selectedFormat;
    return matchesSearch && matchesGenre && matchesFormat;
  });

  const stats = [
    { label: "Scripts", value: screenplays.length.toString(), icon: FileText },
    { label: "Writers", value: "120", icon: User },
    { label: "Acquired", value: "45", icon: Star },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030303] pt-20">
        <div className="h-[50vh] bg-[#0a0a0a] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303]">
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] origin-left z-50" style={{ scaleX }} />

      {/* Hero Section */}
      <section className="relative py-32 px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0">
          <motion.div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%]" style={{ background: "radial-gradient(circle at 30% 30%, rgba(201,169,97,0.1) 0%, transparent 50%)" }} animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A961]/20 border border-[#C9A961]/30 rounded-full text-[#C9A961] text-sm font-medium mb-6 uppercase tracking-[0.2em]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <Sparkles className="w-4 h-4" />Screenplay Marketplace
              </motion.span>
              <TextReveal>
                <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.1]" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>
                  Discover<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A961] to-[#E8D5A3]">Tomorrow's</span> Stories
                </h1>
              </TextReveal>
              <motion.p className="text-xl text-slate-400 mb-8 leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ fontFamily: 'Outfit, sans-serif' }}>
                Connect with emerging screenwriters. Acquire acquisition-ready scripts across all genres.
              </motion.p>

              {/* Stats */}
              <motion.div className="flex items-center gap-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                {stats.map((stat, i) => (
                  <div key={stat.label} className="text-center">
                    <stat.icon className="w-6 h-6 text-[#C9A961] mx-auto mb-2" />
                    <p className="text-3xl text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}><Counter value={stat.value} suffix="+" /></p>
                    <p className="text-sm text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Search Card */}
            <motion.div className="relative" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <div className="bg-[#0F0F11] border border-[#C9A961]/30 rounded-3xl p-8">
                <h3 className="text-2xl text-white mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>Find Scripts</h3>
                
                <div className="relative mb-6">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9A961]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title or keyword..."
                    className="w-full bg-black/40 border border-[#C9A961]/20 rounded-xl pl-12 pr-4 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-[#C9A961]/60"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="relative">
                    <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)} className="w-full bg-black/40 border border-[#C9A961]/20 rounded-xl px-4 py-3 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C9A961]/60" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      {genres.map(g => <option key={g} value={g} className="bg-[#111]">{g === "All" ? "All Genres" : g}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A961] pointer-events-none" />
                  </div>
                  <div className="relative">
                    <select value={selectedFormat} onChange={(e) => setSelectedFormat(e.target.value)} className="w-full bg-black/40 border border-[#C9A961]/20 rounded-xl px-4 py-3 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C9A961]/60" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      {formats.map(f => <option key={f} value={f} className="bg-[#111]">{f === "All" ? "All Formats" : f}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A961] pointer-events-none" />
                  </div>
                </div>

                <Button className="w-full bg-[#C9A961] text-black hover:bg-[#D4B872] py-4 rounded-xl font-semibold uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Search Scripts
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <TextReveal>
              <h2 className="text-3xl md:text-4xl text-white" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>
                {searchQuery || selectedGenre !== "All" || selectedFormat !== "All" ? "Search Results" : "Featured Scripts"}
              </h2>
            </TextReveal>
            <motion.span className="text-slate-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontFamily: 'Outfit, sans-serif' }}>
              {filteredScreenplays.length} scripts
            </motion.span>
          </div>

          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredScreenplays.map((screenplay) => (
                <StaggerItem key={screenplay.id}>
                  <ScreenplayCard screenplay={screenplay} user={user} navigate={navigate} />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          {filteredScreenplays.length === 0 && (
            <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <BookOpen className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No scripts found matching your criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 md:px-16 relative overflow-hidden">
        <motion.div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, rgba(201,169,97,0.1) 0%, transparent 70%)" }} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 10, repeat: Infinity }} />
        <div className="max-w-3xl mx-auto text-center relative">
          <TextReveal>
            <h2 className="text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>Are You a Writer?</h2>
          </TextReveal>
          <motion.p className="text-xl text-slate-400 mb-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} style={{ fontFamily: 'Outfit, sans-serif' }}>
            Submit your screenplay to our marketplace and connect with producers worldwide.
          </motion.p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/auth?mode=register">
              <Button className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-10 py-6 rounded-full font-bold text-lg uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Submit Your Script
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const ScreenplayCard = ({ screenplay, user, navigate }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleAccess = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to request access");
      navigate("/auth");
      return;
    }
    toast.success("Access request sent!");
  };

  return (
    <TiltCard className="h-full">
      <motion.div
        className="relative h-full bg-[#0F0F11] border border-[#C9A961]/20 rounded-2xl overflow-hidden group hover:border-[#C9A961]/50 transition-all"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -5 }}
        style={{ boxShadow: isHovered ? '0 20px 40px rgba(201,169,97,0.15)' : 'none' }}
      >
        {/* Header */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-14 h-14 rounded-2xl bg-[#C9A961]/10 flex items-center justify-center border border-[#C9A961]/30">
              <FileText className="w-7 h-7 text-[#C9A961]" />
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${screenplay.status === "Available" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-amber-500/20 text-amber-400 border border-amber-500/30"}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {screenplay.status}
              </span>
            </div>
          </div>

          <span className="text-[#C9A961] text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{screenplay.genre}</span>
          <h3 className="text-2xl text-white mt-2 mb-3 group-hover:text-[#C9A961] transition-colors" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>{screenplay.title}</h3>
          
          {/* Synopsis - Full display with scroll if needed */}
          <div className="bg-black/30 rounded-xl p-4 mb-4 border border-white/5">
            <p className="text-slate-300 text-sm leading-relaxed" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {screenplay.logline}
            </p>
          </div>
        </div>

        {/* Meta */}
        <div className="px-6 py-4 bg-black/20 border-t border-[#C9A961]/10">
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-[#C9A961]/60 text-xs mb-1 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Format</p>
              <p className="text-white font-medium" style={{ fontFamily: 'Outfit, sans-serif' }}>{screenplay.format}</p>
            </div>
            <div>
              <p className="text-[#C9A961]/60 text-xs mb-1 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Pages</p>
              <p className="text-white font-medium" style={{ fontFamily: 'Outfit, sans-serif' }}>{screenplay.pages}</p>
            </div>
            <div>
              <p className="text-[#C9A961]/60 text-xs mb-1 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Budget</p>
              <p className="text-[#C9A961] font-semibold" style={{ fontFamily: 'Outfit, sans-serif' }}>{screenplay.budget_range}</p>
            </div>
          </div>
        </div>

        {/* Writer */}
        <div className="px-6 py-4 bg-black/10 border-t border-[#C9A961]/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C9A961] to-[#8B6914] flex items-center justify-center text-black font-bold text-lg" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                {screenplay.writer?.charAt(0)}
              </div>
              <div>
                <p className="text-white font-medium" style={{ fontFamily: 'Outfit, sans-serif' }}>{screenplay.writer}</p>
                <p className="text-slate-500 text-xs uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Writer</p>
              </div>
            </div>
            <motion.button
              onClick={handleAccess}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 bg-[#C9A961] text-black rounded-lg text-sm font-semibold hover:bg-[#D4B872] transition-colors flex items-center gap-2 uppercase tracking-wider"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <Lock className="w-4 h-4" />Request
            </motion.button>
          </div>
        </div>
      </motion.div>
    </TiltCard>
  );
};

export default ScreenplaysPage;
