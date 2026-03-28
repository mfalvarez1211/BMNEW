import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, Check, Star, Clock, ChevronLeft, ChevronRight, Info, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// Animation components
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

const StaggerContainer = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
    >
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
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    setRotateX((y - 0.5) * -15);
    setRotateY((x - 0.5) * 15);
  };
  const reset = () => { setRotateX(0); setRotateY(0); };
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={reset} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className={className}>
      {children}
    </motion.div>
  );
};

const CATEGORY_ROWS = [
  { title: "What's New", filter: "New on Block Moon", type: "category" },
  { title: "Top 10 This Week", filter: "Trending Now", type: "category", showRank: true },
  { title: "Action Movies", filter: "Action", type: "genre" },
  { title: "Drama", filter: "Drama", type: "genre" },
  { title: "Sci-Fi Collection", filter: "Sci-Fi", type: "genre" },
  { title: "Award Winners", filter: "Award Winners", type: "category" },
  { title: "Thriller", filter: "Thriller", type: "genre" },
  { title: "International Cinema", filter: "International Cinema", type: "category" },
  { title: "Comedy", filter: "Comedy", type: "genre" },
  { title: "Independent Picks", filter: "Independent Picks", type: "category" },
  { title: "Mystery", filter: "Mystery", type: "genre" },
  { title: "Romance", filter: "Romance", type: "genre" },
  { title: "Documentary", filter: "Documentary", type: "genre" },
  { title: "Festival Selections", filter: "Festival Selections", type: "category" },
  { title: "Critically Acclaimed", filter: "Award Winners", type: "category" },
  { title: "Editor's Choice", filter: "Featured", type: "category" },
];

const FilmsPage = () => {
  const [films, setFilms] = useState([]);
  const [featuredFilm, setFeaturedFilm] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => { fetchData(); }, [user, token]);

  const fetchData = async () => {
    try {
      const [filmsRes, featuredRes] = await Promise.all([axios.get(`${API}/films`), axios.get(`${API}/films/featured`)]);
      setFilms(filmsRes.data);
      setFeaturedFilm(featuredRes.data);
      if (user && token) {
        try {
          const watchlistRes = await axios.get(`${API}/watchlist`, { headers: { Authorization: `Bearer ${token}` } });
          setWatchlist(watchlistRes.data.map(f => f.id));
        } catch (e) {}
      }
    } catch (error) { console.error("Error:", error); }
    finally { setLoading(false); }
  };

  const getFilmsForCategory = (filter, type) => type === "genre" ? films.filter(f => f.genre?.includes(filter)) : films.filter(f => f.category?.includes(filter));

  const handleAddToWatchlist = async (filmId, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!user) { toast.error("Please sign in"); navigate("/auth"); return; }
    try {
      if (watchlist.includes(filmId)) {
        await axios.delete(`${API}/watchlist/${filmId}`, { headers: { Authorization: `Bearer ${token}` } });
        setWatchlist(prev => prev.filter(id => id !== filmId));
        toast.success("Removed from watchlist");
      } else {
        await axios.post(`${API}/watchlist/${filmId}`, {}, { headers: { Authorization: `Bearer ${token}` } });
        setWatchlist(prev => [...prev, filmId]);
        toast.success("Added to watchlist");
      }
    } catch (error) { toast.error("Failed to update watchlist"); }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-[#030303] pt-20">
          <div className="h-[90vh] bg-[#0a0a0a] animate-pulse" />
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] origin-left z-50" style={{ scaleX }} />
      
      <div data-testid="films-page" className="min-h-screen bg-[#030303] pt-20">
        {featuredFilm && <HeroSection film={featuredFilm} isInWatchlist={watchlist.includes(featuredFilm.id)} onWatchlistToggle={(e) => handleAddToWatchlist(featuredFilm.id, e)} />}
        
        <main className="relative z-10 -mt-32 pb-16">
          {CATEGORY_ROWS.map((row, index) => {
            const categoryFilms = getFilmsForCategory(row.filter, row.type);
            if (categoryFilms.length === 0) return null;
            return <CategoryRow key={row.title} title={row.title} films={categoryFilms} showRank={row.showRank} watchlist={watchlist} onWatchlistToggle={handleAddToWatchlist} delay={index * 0.05} />;
          })}
        </main>
      </div>
    </>
  );
};

const HeroSection = ({ film, isInWatchlist, onWatchlistToggle }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.section ref={ref} className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        {!imageLoaded && <div className="absolute inset-0 bg-[#0a0a0a] animate-pulse" />}
        <img src={film.backdrop_url || film.poster_url} alt={film.title} className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? "opacity-100" : "opacity-0"}`} onLoad={() => setImageLoaded(true)} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/30 to-transparent" />
      </motion.div>

      <motion.div className="relative z-10 h-full flex items-center px-8 md:px-16" style={{ opacity }}>
        <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <motion.span className="inline-flex items-center gap-2 px-4 py-2 bg-[#C9A961]/20 border border-[#C9A961]/30 rounded-full text-[#C9A961] text-sm font-medium mb-6 uppercase tracking-[0.2em]" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <Sparkles className="w-4 h-4" />Featured Film
          </motion.span>
          <TextReveal delay={0.4}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-4 leading-[1.1]" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>{film.title}</h1>
          </TextReveal>
          <motion.div className="flex items-center gap-4 text-sm text-slate-300 mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ fontFamily: 'Outfit, sans-serif' }}>
            {film.rating > 0 && <span className="flex items-center gap-1.5 text-[#C9A961] font-semibold"><Star className="w-4 h-4 fill-[#C9A961]" />{film.rating.toFixed(1)}</span>}
            <span>{film.year}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{film.duration}</span>
            <span className="px-3 py-1 bg-white/10 rounded-full text-xs">{film.genre?.[0]}</span>
          </motion.div>
          <motion.p className="text-slate-400 text-lg leading-relaxed mb-8 line-clamp-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} style={{ fontFamily: 'Outfit, sans-serif' }}>{film.synopsis}</motion.p>
          <motion.div className="flex items-center gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <Link to={`/films/${film.id}`}>
              <Button className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-6 rounded-full font-bold text-base flex items-center gap-2 group uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <Play className="w-5 h-5 fill-black group-hover:scale-110 transition-transform" />Play Now
              </Button>
            </Link>
            <Link to={`/films/${film.id}`}>
              <Button variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 px-6 py-6 rounded-full font-semibold flex items-center gap-2 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                <Info className="w-5 h-5" />More Info
              </Button>
            </Link>
            <motion.button onClick={onWatchlistToggle} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className={`w-14 h-14 rounded-full backdrop-blur-md flex items-center justify-center border-2 transition-all ${isInWatchlist ? "bg-[#C9A961] text-black border-[#C9A961]" : "bg-white/10 text-white border-white/20 hover:border-[#C9A961]"}`}>
              {isInWatchlist ? <Check className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

const CategoryRow = ({ title, films, showRank, watchlist, onWatchlistToggle, delay = 0 }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) { el.addEventListener("scroll", checkScroll); return () => el.removeEventListener("scroll", checkScroll); }
  }, [films]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <motion.div ref={ref} className={`mb-16 group/row ${showRank ? "mt-12" : ""}`} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }} transition={{ duration: 0.6, delay }}>
      <div className="px-8 md:px-16 mb-6">
        {showRank ? (
          <div className="flex items-center gap-4">
            <h2 className="text-3xl md:text-4xl" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}><span className="text-[#C9A961]">TOP 10</span> <span className="text-white">This Week</span></h2>
            <div className="h-8 w-px bg-[#C9A961]/30" />
            <span className="text-sm text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>Most watched films</span>
          </div>
        ) : (
          <h2 className="text-2xl md:text-3xl text-white flex items-center gap-3 group-hover/row:text-[#C9A961] transition-colors" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>
            {title}
            <ChevronRight className="w-6 h-6 text-slate-600 opacity-0 group-hover/row:opacity-100 group-hover/row:translate-x-1 transition-all" />
          </h2>
        )}
      </div>

      <div className="relative group/carousel">
        <AnimatePresence>
          {canScrollLeft && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => scroll("left")} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-[#C9A961]/90 backdrop-blur-md flex items-center justify-center hover:bg-[#C9A961] transition-colors shadow-lg">
              <ChevronLeft className="w-8 h-8 text-black" />
            </motion.button>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {canScrollRight && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => scroll("right")} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-[#C9A961]/90 backdrop-blur-md flex items-center justify-center hover:bg-[#C9A961] transition-colors shadow-lg">
              <ChevronRight className="w-8 h-8 text-black" />
            </motion.button>
          )}
        </AnimatePresence>

        <div ref={scrollRef} className={`flex overflow-x-auto scrollbar-hide px-8 md:px-16 pb-4 ${showRank ? "gap-10" : "gap-6"}`} style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {films.slice(0, 10).map((film, index) => (
            <motion.div
              key={film.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
              transition={{ duration: 0.5, delay: delay + index * 0.08 }}
            >
              <FilmCard film={film} rank={showRank ? index + 1 : null} isInWatchlist={watchlist.includes(film.id)} onWatchlistToggle={(e) => onWatchlistToggle(film.id, e)} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};


const FilmCard = ({ film, rank, isInWatchlist, onWatchlistToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const hoverTimerRef = useRef(null);

  // Base dimensions
  const cardWidth = rank ? 220 : 350;
  const rankWidth = rank ? 80 : 0;
  const totalWidth = cardWidth + rankWidth;
  const expandedExtraWidth = 260;

  const handleMouseEnter = () => {
    setIsHovered(true);
    hoverTimerRef.current = setTimeout(() => {
      setIsExpanded(true);
    }, 2000);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsExpanded(false);
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  // Regular card (non-Top 10)
  if (!rank) {
    return (
      <motion.div 
        className="relative flex-shrink-0"
        animate={{ width: isExpanded ? cardWidth + expandedExtraWidth : cardWidth }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
        style={{ zIndex: isExpanded ? 50 : isHovered ? 10 : 1 }}
      >
        <motion.div
          className="relative cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          animate={{ scale: isHovered && !isExpanded ? 1.02 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        >
          <motion.div 
            className={`relative flex overflow-hidden rounded-2xl bg-[#111] border transition-colors duration-300 ${isHovered ? "border-[#C9A961]/50 shadow-2xl shadow-[#C9A961]/20" : "border-white/5"}`}
            animate={{ width: isExpanded ? cardWidth + expandedExtraWidth : cardWidth }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
          >
            <Link to={`/films/${film.id}`} data-testid={`film-card-${film.id}`} className="flex-shrink-0" style={{ width: cardWidth }}>
              <div className="relative aspect-[2/3]" style={{ width: cardWidth }}>
                {!imageLoaded && <div className="absolute inset-0 bg-[#1a1a1a] animate-pulse" />}
                <img src={film.poster_url} alt={film.title} className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"} ${isHovered && !isExpanded ? "brightness-75" : "brightness-100"}`} onLoad={() => setImageLoaded(true)} />
                <AnimatePresence>
                  {isHovered && !isExpanded && (
                    <motion.div className="absolute inset-0 bg-black/40 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <motion.div className="w-16 h-16 rounded-full bg-[#C9A961] flex items-center justify-center shadow-lg" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Play className="w-7 h-7 text-black fill-black ml-1" />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
                {film.rating > 0 && (
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full text-sm font-bold text-[#C9A961] flex items-center gap-1.5 border border-[#C9A961]/30">
                    <Star className="w-4 h-4 fill-[#C9A961]" />{film.rating.toFixed(1)}
                  </div>
                )}
                <motion.button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onWatchlistToggle(e); }} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center border transition-all ${isHovered ? "opacity-100" : "opacity-0"} ${isInWatchlist ? "bg-[#C9A961] text-black border-[#C9A961]" : "bg-black/60 text-white border-white/30"}`}>
                  {isInWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </motion.button>
              </div>
            </Link>
            <AnimatePresence>
              {isExpanded && (
                <motion.div className="flex-shrink-0 bg-gradient-to-r from-[#0a0a0a] to-[#111] p-5 flex flex-col justify-center" style={{ width: expandedExtraWidth }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                  <h3 className="text-white text-xl mb-3 line-clamp-2" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>{film.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-slate-400 mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <span className="text-[#C9A961] font-semibold">{film.year}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{film.duration}</span>
                  </div>
                  {film.rating > 0 && (
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-5 h-5 fill-[#C9A961] text-[#C9A961]" />
                      <span className="font-bold text-lg text-[#C9A961]">{film.rating.toFixed(1)}</span>
                      <span className="text-slate-500 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>/ 10</span>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {film.genre?.slice(0, 3).map((g) => (<span key={g} className="px-2.5 py-1 text-xs bg-white/10 text-slate-300 rounded-full" style={{ fontFamily: 'Outfit, sans-serif' }}>{g}</span>))}
                  </div>
                  {film.synopsis && <p className="text-sm text-slate-400 line-clamp-3 mb-5" style={{ fontFamily: 'Outfit, sans-serif' }}>{film.synopsis}</p>}
                  <div className="flex flex-col gap-2 mt-auto">
                    <Link to={`/films/${film.id}`}><motion.button className="w-full flex items-center justify-center gap-2 bg-[#C9A961] text-black font-semibold py-3 rounded-lg uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }} whileHover={{ scale: 1.02 }}><Play className="w-5 h-5 fill-black" /> Play Now</motion.button></Link>
                    <div className="flex gap-2">
                      <Link to={`/films/${film.id}`} className="flex-1"><motion.button className="w-full flex items-center justify-center gap-2 bg-white/10 text-white py-2.5 rounded-lg border border-white/10 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.75rem' }} whileHover={{ scale: 1.02 }}><Info className="w-4 h-4" /> Info</motion.button></Link>
                      <motion.button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onWatchlistToggle(e); }} className={`px-4 py-2.5 rounded-lg border ${isInWatchlist ? "bg-[#C9A961] text-black border-[#C9A961]" : "bg-white/10 text-white border-white/10"}`} whileHover={{ scale: 1.02 }}>{isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}</motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }

  // Top 10 card with rank number - aligned layout
  const cardHeight = 330; // Fixed height for consistent alignment
  
  return (
    <motion.div 
      className="relative flex-shrink-0 flex items-end"
      animate={{ width: isExpanded ? totalWidth + expandedExtraWidth : totalWidth }}
      transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
      style={{ zIndex: isExpanded ? 50 : isHovered ? 10 : 1, height: cardHeight }}
    >
      {/* Rank Number - absolutely positioned to not affect layout */}
      <div className="absolute left-0 bottom-0 flex items-end justify-end pointer-events-none" style={{ width: rankWidth, height: cardHeight }}>
        <span 
          className="font-black leading-none"
          style={{ 
            fontSize: "120px",
            background: "linear-gradient(180deg, #C9A961 0%, #8B6914 50%, #C9A961 100%)", 
            WebkitBackgroundClip: "text", 
            WebkitTextFillColor: "transparent",
            transform: "translateX(15px) translateY(10px)"
          }}
        >
          {rank}
        </span>
      </div>

      {/* Card - positioned with left margin for rank */}
      <motion.div
        className="relative cursor-pointer flex-shrink-0"
        style={{ marginLeft: rankWidth }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={{ scale: isHovered && !isExpanded ? 1.02 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <motion.div 
          className={`relative flex overflow-hidden rounded-xl bg-[#111] border transition-colors duration-300 ${isHovered ? "border-[#C9A961]/50 shadow-2xl shadow-[#C9A961]/20" : "border-white/5"}`}
          animate={{ width: isExpanded ? cardWidth + expandedExtraWidth : cardWidth }}
          transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
        >
          <Link to={`/films/${film.id}`} data-testid={`film-card-${film.id}`} className="flex-shrink-0" style={{ width: cardWidth }}>
            <div className="relative aspect-[2/3]" style={{ width: cardWidth }}>
              {!imageLoaded && <div className="absolute inset-0 bg-[#1a1a1a] animate-pulse" />}
              <img src={film.poster_url} alt={film.title} className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"} ${isHovered && !isExpanded ? "brightness-75" : "brightness-100"}`} onLoad={() => setImageLoaded(true)} />
              <AnimatePresence>
                {isHovered && !isExpanded && (
                  <motion.div className="absolute inset-0 bg-black/40 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <motion.div className="w-12 h-12 rounded-full bg-[#C9A961] flex items-center justify-center shadow-lg" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              {film.rating > 0 && (
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-full text-xs font-bold text-[#C9A961] flex items-center gap-1 border border-[#C9A961]/30">
                  <Star className="w-3 h-3 fill-[#C9A961]" />{film.rating.toFixed(1)}
                </div>
              )}
              <motion.button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onWatchlistToggle(e); }} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center border transition-all ${isHovered ? "opacity-100" : "opacity-0"} ${isInWatchlist ? "bg-[#C9A961] text-black border-[#C9A961]" : "bg-black/60 text-white border-white/30"}`}>
                {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </motion.button>
            </div>
          </Link>
          <AnimatePresence>
            {isExpanded && (
              <motion.div className="flex-shrink-0 bg-gradient-to-r from-[#0a0a0a] to-[#111] p-4 flex flex-col justify-center" style={{ width: expandedExtraWidth }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h3 className="font-bold text-white text-lg mb-2 line-clamp-2">{film.title}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                  <span className="text-[#C9A961] font-semibold">{film.year}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{film.duration}</span>
                </div>
                {film.rating > 0 && (
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 fill-[#C9A961] text-[#C9A961]" />
                    <span className="font-bold text-[#C9A961]">{film.rating.toFixed(1)}</span>
                    <span className="text-slate-500 text-xs">/ 10</span>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {film.genre?.slice(0, 2).map((g) => (<span key={g} className="px-2 py-0.5 text-xs bg-white/10 text-slate-300 rounded-full">{g}</span>))}
                </div>
                {film.synopsis && <p className="text-xs text-slate-400 line-clamp-2 mb-3">{film.synopsis}</p>}
                <div className="flex flex-col gap-2 mt-auto">
                  <Link to={`/films/${film.id}`}><motion.button className="w-full flex items-center justify-center gap-2 bg-[#C9A961] text-black font-semibold py-2 rounded-lg text-sm" whileHover={{ scale: 1.02 }}><Play className="w-4 h-4 fill-black" /> Play</motion.button></Link>
                  <div className="flex gap-2">
                    <Link to={`/films/${film.id}`} className="flex-1"><motion.button className="w-full flex items-center justify-center gap-1 bg-white/10 text-white py-2 rounded-lg border border-white/10 text-sm" whileHover={{ scale: 1.02 }}><Info className="w-3.5 h-3.5" /> Info</motion.button></Link>
                    <motion.button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onWatchlistToggle(e); }} className={`px-3 py-2 rounded-lg border ${isInWatchlist ? "bg-[#C9A961] text-black border-[#C9A961]" : "bg-white/10 text-white border-white/10"}`} whileHover={{ scale: 1.02 }}>{isInWatchlist ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}</motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default FilmsPage;
