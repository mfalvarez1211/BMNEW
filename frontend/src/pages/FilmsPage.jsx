import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, Check, Star, Clock, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// Category definitions for rows - 16 categories total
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
  // 6 new categories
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

  useEffect(() => {
    fetchData();
  }, [user, token]);

  const fetchData = async () => {
    try {
      const [filmsRes, featuredRes] = await Promise.all([
        axios.get(`${API}/films`),
        axios.get(`${API}/films/featured`)
      ]);
      
      setFilms(filmsRes.data);
      setFeaturedFilm(featuredRes.data);

      if (user && token) {
        try {
          const watchlistRes = await axios.get(`${API}/watchlist`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setWatchlist(watchlistRes.data.map(f => f.id));
        } catch (e) {}
      }
    } catch (error) {
      console.error("Error fetching films:", error);
    } finally {
      setLoading(false);
    }
  };

  const getFilmsForCategory = (filter, type) => {
    if (type === "genre") {
      return films.filter(f => f.genre?.includes(filter));
    } else {
      return films.filter(f => f.category?.includes(filter));
    }
  };

  const handleAddToWatchlist = async (filmId, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    
    if (!user) {
      toast.error("Please sign in to add to watchlist");
      navigate("/auth");
      return;
    }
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
    } catch (error) {
      toast.error("Failed to update watchlist");
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-[#020204] pt-20">
          <div className="h-[90vh] bg-[#0a0a0a] animate-pulse" />
          <div className="px-8 py-8 space-y-8">
            {[...Array(3)].map((_, i) => (
              <div key={i}>
                <div className="h-6 w-48 bg-[#111] rounded mb-4" />
                <div className="flex gap-4 overflow-hidden">
                  {[...Array(6)].map((_, j) => (
                    <div key={j} className="flex-shrink-0 w-[200px] aspect-[2/3] bg-[#111] animate-pulse rounded-lg" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      
      <div data-testid="films-page" className="min-h-screen bg-[#020204] pt-20">
        {/* Hero Section - 2/3 of screen */}
        {featuredFilm && (
          <HeroSection 
            film={featuredFilm} 
            isInWatchlist={watchlist.includes(featuredFilm.id)}
            onWatchlistToggle={(e) => handleAddToWatchlist(featuredFilm.id, e)}
          />
        )}

        {/* Category Rows */}
        <main className="relative z-10 -mt-24 pb-16">
          {CATEGORY_ROWS.map((row, index) => {
            const categoryFilms = getFilmsForCategory(row.filter, row.type);
            if (categoryFilms.length === 0) return null;
            
            return (
              <CategoryRow
                key={row.title}
                title={row.title}
                films={categoryFilms}
                showRank={row.showRank}
                watchlist={watchlist}
                onWatchlistToggle={handleAddToWatchlist}
                delay={index * 0.1}
              />
            );
          })}
        </main>
      </div>
    </>
  );
};

// Hero Section Component - Almost full screen height
const HeroSection = ({ film, isInWatchlist, onWatchlistToggle }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#0a0a0a] animate-pulse" />
        )}
        <img
          src={film.backdrop_url || film.poster_url}
          alt={film.title}
          className={`w-full h-full object-cover transition-opacity duration-700 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020204] via-[#020204]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#020204] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-8 md:px-12 lg:px-16">
        <motion.div 
          className="max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Featured Badge */}
          <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase bg-red-600 text-white rounded mb-5">
            Featured Film
          </span>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            {film.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center gap-4 text-sm text-slate-300 mb-4">
            {film.rating > 0 && (
              <span className="flex items-center gap-1.5 text-yellow-400 font-semibold">
                <Star className="w-4 h-4 fill-yellow-400" />
                {film.rating.toFixed(1)}
              </span>
            )}
            <span>{film.year}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {film.duration}
            </span>
            <span className="px-2 py-0.5 border border-slate-600 rounded text-xs">
              {film.genre?.[0]}
            </span>
          </div>

          {/* Synopsis */}
          <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 line-clamp-3">
            {film.synopsis}
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <Link to={`/films/${film.id}`}>
              <Button 
                data-testid="hero-play-btn"
                className="bg-white text-black hover:bg-slate-100 px-8 py-6 rounded-lg font-bold text-base flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-black" />
                Play
              </Button>
            </Link>
            <Link to={`/films/${film.id}`}>
              <Button 
                data-testid="hero-info-btn"
                variant="outline"
                className="bg-white/20 backdrop-blur-sm border-white/20 text-white hover:bg-white/30 px-6 py-6 rounded-lg font-semibold text-base flex items-center gap-2"
              >
                <Info className="w-5 h-5" />
                More Info
              </Button>
            </Link>
            <button
              onClick={onWatchlistToggle}
              data-testid="hero-watchlist-btn"
              className={`w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center border-2 transition-all ${
                isInWatchlist
                  ? "bg-white text-black border-white"
                  : "bg-white/10 text-white border-white/30 hover:bg-white/20"
              }`}
            >
              {isInWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Category Row Component (Netflix-style horizontal scroll)
const CategoryRow = ({ title, films, showRank, watchlist, onWatchlistToggle, delay = 0 }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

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
    if (el) {
      el.addEventListener("scroll", checkScroll);
      return () => el.removeEventListener("scroll", checkScroll);
    }
  }, [films]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <motion.div 
      className={`mb-12 group/row ${showRank ? "mt-8" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      {/* Row Title */}
      <div className="px-8 md:px-12 lg:px-16 mb-5">
        {showRank ? (
          <div className="flex items-center gap-4">
            <h2 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
              <span className="text-[#C9A961]">TOP 10</span>
              <span className="text-white">This Week</span>
            </h2>
            <div className="h-8 w-px bg-[#C9A961]/30" />
            <span className="text-sm text-slate-500 font-medium">Most watched films</span>
          </div>
        ) : (
          <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            {title}
            <ChevronRight className="w-6 h-6 text-slate-500 opacity-0 group-hover/row:opacity-100 transition-opacity" />
          </h2>
        )}
      </div>

      {/* Carousel */}
      <div className="relative group/carousel">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-0 z-20 w-16 md:w-20 flex items-center justify-center bg-gradient-to-r from-[#020204] to-transparent opacity-0 group-hover/carousel:opacity-100 transition-opacity"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
              <ChevronLeft className="w-8 h-8 text-white" />
            </div>
          </button>
        )}

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-0 bottom-0 z-20 w-16 md:w-20 flex items-center justify-center bg-gradient-to-l from-[#020204] to-transparent opacity-0 group-hover/carousel:opacity-100 transition-opacity"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
              <ChevronRight className="w-8 h-8 text-white" />
            </div>
          </button>
        )}

        {/* Scrollable Container - increased gap for Top 10 */}
        <div
          ref={scrollRef}
          className={`flex overflow-x-auto scrollbar-hide px-8 md:px-12 lg:px-16 pb-6 ${showRank ? "gap-12" : "gap-6"}`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {films.slice(0, 10).map((film, index) => (
            <CarouselCard
              key={film.id}
              film={film}
              rank={showRank ? index + 1 : null}
              isInWatchlist={watchlist.includes(film.id)}
              onWatchlistToggle={(e) => onWatchlistToggle(film.id, e)}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Carousel Card Component - Large 3x size
const CarouselCard = ({ film, rank, isInWatchlist, onWatchlistToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link to={`/films/${film.id}`} data-testid={`film-card-${film.id}`}>
      <motion.div
        className="flex-shrink-0 relative cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.03, zIndex: 10 }}
        transition={{ duration: 0.2 }}
      >
        {/* Rank Number (for Top 10) - Bold and Visible */}
        {rank && (
          <div className="absolute -left-4 bottom-4 z-20 flex items-end">
            <div className="relative">
              {/* Shadow/Glow effect */}
              <span 
                className="absolute text-[200px] font-black leading-none opacity-30 blur-sm"
                style={{ 
                  fontFamily: "system-ui",
                  color: "#C9A961",
                  left: "2px",
                  top: "2px"
                }}
              >
                {rank}
              </span>
              {/* Main number with gradient */}
              <span 
                className="relative text-[200px] font-black leading-none"
                style={{ 
                  fontFamily: "system-ui",
                  background: "linear-gradient(180deg, #C9A961 0%, #8B6914 50%, #C9A961 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "0 0 40px rgba(201, 169, 97, 0.3)"
                }}
              >
                {rank}
              </span>
            </div>
          </div>
        )}

        {/* Card - 3x bigger */}
        <div className={`relative overflow-hidden rounded-xl bg-[#111] ${rank ? "ml-28" : ""}`}
          style={{ width: rank ? "300px" : "400px" }}
        >
          {/* Poster */}
          <div className="relative aspect-[2/3]">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-[#1a1a1a] animate-pulse" />
            )}
            <img
              src={film.poster_url}
              alt={film.title}
              className={`w-full h-full object-cover transition-all duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              } ${isHovered ? "brightness-50" : "brightness-100"}`}
              onLoad={() => setImageLoaded(true)}
            />
            
            {/* Hover Overlay */}
            <div className={`absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-200 ${isHovered ? "opacity-100" : "opacity-0"}`}>
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                  className="w-20 h-20 rounded-full bg-white flex items-center justify-center"
                >
                  <Play className="w-9 h-9 text-black fill-black ml-1" />
                </motion.div>
              </div>

              {/* Bottom Info */}
              <div className="relative z-10">
                <h3 className="font-bold text-white text-xl line-clamp-2 mb-2">
                  {film.title}
                </h3>
                <div className="flex items-center gap-3 text-base text-slate-300">
                  <span>{film.year}</span>
                  <span>•</span>
                  <span>{film.duration}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {film.genre?.slice(0, 2).map((g) => (
                    <span key={g} className="px-3 py-1 text-sm bg-white/10 text-white rounded-full">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Rating Badge */}
            {film.rating > 0 && (
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg text-base font-bold text-yellow-400 flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-yellow-400" />
                {film.rating.toFixed(1)}
              </div>
            )}

            {/* Watchlist Button */}
            <button
              onClick={onWatchlistToggle}
              className={`absolute top-4 right-4 w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center border-2 transition-all opacity-0 group-hover:opacity-100 ${
                isInWatchlist
                  ? "bg-white text-black border-white"
                  : "bg-black/50 text-white border-white/30 hover:bg-white/20"
              }`}
            >
              {isInWatchlist ? <Check className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default FilmsPage;
