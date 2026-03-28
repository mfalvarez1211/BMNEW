import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Play, Clock, Calendar, Eye, ChevronRight, Sparkles, Film } from "lucide-react";
import { motion, useScroll, useSpring, useInView, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API } from "@/App";
import { Button } from "@/components/ui/button";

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
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: delay } } }}>
      {children}
    </motion.div>
  );
};

const StaggerItem = ({ children }) => (
  <motion.div variants={{ hidden: { opacity: 0, y: 50, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } } }}>
    {children}
  </motion.div>
);

const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const handleMouse = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setRotateX(((e.clientY - top) / height - 0.5) * -15);
    setRotateY(((e.clientX - left) / width - 0.5) * 15);
  };
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={() => { setRotateX(0); setRotateY(0); }} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className={className}>
      {children}
    </motion.div>
  );
};

const MagneticButton = ({ children, className }) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const handleMouse = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - left - width / 2) * 0.15, y: (e.clientY - top - height / 2) * 0.15 });
  };
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={() => setPos({ x: 0, y: 0 })} animate={pos} transition={{ type: "spring", stiffness: 150, damping: 15 }} className={className}>
      {children}
    </motion.div>
  );
};

const TrailersPage = () => {
  const [trailers, setTrailers] = useState([]);
  const [featuredTrailer, setFeaturedTrailer] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const categories = ["All", "Upcoming", "Proof of Concept", "Behind the Scenes", "Short Films"];

  useEffect(() => { fetchTrailers(); }, []);

  const fetchTrailers = async () => {
    try {
      const res = await axios.get(`${API}/trailers`);
      setTrailers(res.data);
      setFeaturedTrailer(res.data[0]);
    } catch (error) { console.error("Error:", error); }
    finally { setLoading(false); }
  };

  const filteredTrailers = selectedCategory === "All" ? trailers : trailers.filter(t => t.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030303] pt-20">
        <div className="h-[70vh] bg-[#0a0a0a] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303]">
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] origin-left z-50" style={{ scaleX }} />

      {/* Hero Section */}
      {featuredTrailer && (
        <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
          <motion.div className="absolute inset-0" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 1.5 }}>
            <img src={featuredTrailer.thumbnail_url} alt={featuredTrailer.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/50" />
          </motion.div>

          <div className="relative z-10 h-full flex items-center px-8 md:px-16">
            <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <motion.span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A961]/20 border border-[#C9A961]/30 rounded-full text-[#C9A961] text-sm font-medium mb-6 uppercase tracking-[0.2em]" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <Sparkles className="w-4 h-4" />Featured Trailer
              </motion.span>
              <TextReveal delay={0.4}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-4 leading-[1.1]" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>{featuredTrailer.title}</h1>
              </TextReveal>
              <motion.p className="text-slate-400 text-lg leading-relaxed mb-6 line-clamp-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ fontFamily: 'Outfit, sans-serif' }}>{featuredTrailer.logline}</motion.p>
              <motion.div className="flex items-center gap-6 text-sm text-slate-400 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} style={{ fontFamily: 'Outfit, sans-serif' }}>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#C9A961]" />{featuredTrailer.duration}</span>
                <span className="flex items-center gap-2"><Eye className="w-4 h-4 text-[#C9A961]" />{featuredTrailer.views?.toLocaleString() || "10K"} views</span>
                <span className="px-3 py-1 bg-[#C9A961]/20 rounded-full text-[#C9A961] text-xs font-medium">{featuredTrailer.category}</span>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                <MagneticButton>
                  <Link to={`/trailers/${featuredTrailer.id}`}>
                    <Button className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-6 rounded-full font-bold text-lg flex items-center gap-3 group uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      <Play className="w-6 h-6 fill-black group-hover:scale-110 transition-transform" />Watch Trailer
                    </Button>
                  </Link>
                </MagneticButton>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-12 px-8 md:px-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-4">
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-3 rounded-full font-medium transition-all uppercase tracking-wider ${selectedCategory === cat ? "bg-[#C9A961] text-black" : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"}`}
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.85rem' }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Trailers Grid */}
      <section className="py-16 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <TextReveal>
              <h2 className="text-4xl md:text-5xl text-white" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>
                {selectedCategory === "All" ? "All Trailers" : selectedCategory}
              </h2>
            </TextReveal>
            <motion.span className="text-slate-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontFamily: 'Outfit, sans-serif' }}>
              {filteredTrailers.length} trailers
            </motion.span>
          </div>

          <StaggerContainer>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTrailers.map((trailer) => (
                <StaggerItem key={trailer.id}>
                  <TrailerCard trailer={trailer} />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          {filteredTrailers.length === 0 && (
            <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Film className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No trailers found in this category</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

const TrailerCard = ({ trailer }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link to={`/trailers/${trailer.id}`}>
      <TiltCard className="group cursor-pointer">
        <motion.div
          className="relative rounded-2xl overflow-hidden bg-[#111] border border-white/5 group-hover:border-[#C9A961]/30 transition-all"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative aspect-video">
            <img src={trailer.thumbnail_url} alt={trailer.title} className={`w-full h-full object-cover transition-all duration-500 ${isHovered ? "scale-110 brightness-50" : "scale-100"}`} />
            
            <AnimatePresence>
              {isHovered && (
                <motion.div className="absolute inset-0 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.div className="w-20 h-20 rounded-full bg-[#C9A961] flex items-center justify-center" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Play className="w-8 h-8 text-black fill-black ml-1" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[#C9A961] text-xs font-medium border border-[#C9A961]/20">
              {trailer.category}
            </div>
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-white text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" />{trailer.duration}
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-xl text-white mb-2 group-hover:text-[#C9A961] transition-colors" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>{trailer.title}</h3>
            <p className="text-slate-500 text-sm line-clamp-2 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>{trailer.logline}</p>
            <div className="flex items-center justify-between text-xs text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
              <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{trailer.views?.toLocaleString() || "10K"} views</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{trailer.release_date || "Coming Soon"}</span>
            </div>
          </div>
        </motion.div>
      </TiltCard>
    </Link>
  );
};

export default TrailersPage;
