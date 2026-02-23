import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, Info, ChevronLeft, ChevronRight, Check, Volume2, VolumeX, Pause } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import FilmCard from "@/components/FilmCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const FilmsPage = () => {
  const [featuredFilm, setFeaturedFilm] = useState(null);
  const [featuredTrailers, setFeaturedTrailers] = useState([]);
  const [currentTrailerIndex, setCurrentTrailerIndex] = useState(0);
  const [films, setFilms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [user, token]);

  // Auto-rotate trailer carousel
  useEffect(() => {
    if (featuredTrailers.length > 1) {
      const interval = setInterval(() => {
        setCurrentTrailerIndex((prev) => (prev + 1) % featuredTrailers.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [featuredTrailers.length]);

  const fetchData = async () => {
    try {
      const [featuredRes, filmsRes, trailersRes] = await Promise.all([
        axios.get(`${API}/films/featured`),
        axios.get(`${API}/films`),
        axios.get(`${API}/trailers`)
      ]);
      
      setFeaturedFilm(featuredRes.data);
      setFilms(filmsRes.data);
      
      // Get top 3 trailers for carousel
      const topTrailers = trailersRes.data.slice(0, 3);
      setFeaturedTrailers(topTrailers);

      // Extract unique categories
      const allCategories = new Set();
      filmsRes.data.forEach(film => {
        film.category?.forEach(cat => allCategories.add(cat));
      });
      setCategories(Array.from(allCategories));

      // Fetch watchlist if logged in
      if (user && token) {
        try {
          const watchlistRes = await axios.get(`${API}/watchlist`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setWatchlist(watchlistRes.data.map(f => f.id));
        } catch (e) {
          console.log("Watchlist fetch error:", e);
        }
      }
    } catch (error) {
      console.error("Error fetching films:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWatchlist = async (filmId) => {
    if (!user) {
      toast.error("Please sign in to add to watchlist");
      navigate("/auth");
      return;
    }

    try {
      if (watchlist.includes(filmId)) {
        await axios.delete(`${API}/watchlist/${filmId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setWatchlist(prev => prev.filter(id => id !== filmId));
        toast.success("Removed from watchlist");
      } else {
        await axios.post(`${API}/watchlist/${filmId}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setWatchlist(prev => [...prev, filmId]);
        toast.success("Added to watchlist");
      }
    } catch (error) {
      toast.error("Failed to update watchlist");
    }
  };

  const getFilmsByCategory = (category) => {
    return films.filter(film => film.category?.includes(category));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020204] pt-16">
        <div className="h-[90vh] bg-background-surface skeleton" />
        <div className="px-8 py-8 space-y-8">
          {[1, 2, 3].map(i => (
            <div key={i}>
              <div className="h-6 w-40 bg-background-surface skeleton mb-4 rounded" />
              <div className="flex gap-4">
                {[1, 2, 3, 4, 5].map(j => (
                  <div key={j} className="w-[180px] aspect-[2/3] bg-background-surface skeleton rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentTrailer = featuredTrailers[currentTrailerIndex];

  return (
    <div data-testid="films-page" className="min-h-screen bg-[#020204]">
      {/* Featured Trailer Carousel */}
      {featuredTrailers.length > 0 && (
        <section className="relative h-[90vh] min-h-[700px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrailerIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${currentTrailer.thumbnail_url})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/40 to-[#020204]/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020204]/80 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Animated Grain Texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />

          {/* Play Button Center */}
          <Link
            to={`/trailers/${currentTrailer.id}`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <motion.div
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 cursor-pointer group hover:bg-white/20 transition-all duration-300">
                <Play className="w-10 h-10 text-white fill-white ml-1 group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute inset-0 rounded-full animate-ping bg-white/10" style={{ animationDuration: "2s" }} />
            </motion.div>
          </Link>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 z-10 px-8 md:px-16 pb-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrailerIndex}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-gradient-to-r from-amber-400 to-yellow-500 text-[#020204] rounded-full">
                    Featured Trailer
                  </span>
                  <span className="text-slate-400 text-sm">{currentTrailer.duration}</span>
                </div>
                <h1
                  data-testid="featured-trailer-title"
                  className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-[1.1]"
                >
                  {currentTrailer.title}
                </h1>
                <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
                  {currentTrailer.logline}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to={`/trailers/${currentTrailer.id}`}>
                    <Button
                      data-testid="hero-watch-trailer-btn"
                      className="bg-white text-[#020204] hover:bg-slate-100 px-8 py-6 rounded-full font-semibold text-base flex items-center gap-3 shadow-2xl shadow-white/20 hover:shadow-white/30 transition-all"
                    >
                      <Play className="w-5 h-5 fill-[#020204]" />
                      Watch Trailer
                    </Button>
                  </Link>
                  {currentTrailer.film_id && (
                    <Link to={`/films/${currentTrailer.film_id}`}>
                      <Button
                        className="bg-white/10 text-white hover:bg-white/20 px-8 py-6 rounded-full font-semibold text-base backdrop-blur-xl border border-white/10 flex items-center gap-3"
                      >
                        <Info className="w-5 h-5" />
                        View Film
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Trailer Carousel Indicators */}
          <div className="absolute bottom-10 right-8 md:right-16 z-20 flex flex-col items-end gap-4">
            <div className="flex gap-2">
              {featuredTrailers.map((_, index) => (
                <button
                  key={index}
                  data-testid={`trailer-indicator-${index}`}
                  onClick={() => setCurrentTrailerIndex(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentTrailerIndex
                      ? "w-10 h-2 bg-gradient-to-r from-amber-400 to-yellow-500"
                      : "w-2 h-2 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500 tracking-wider">
              {currentTrailerIndex + 1} / {featuredTrailers.length}
            </p>
          </div>

          {/* Thumbnail Preview Strip */}
          <div className="absolute bottom-32 right-8 md:right-16 z-20 hidden lg:flex gap-3">
            {featuredTrailers.map((trailer, index) => (
              <button
                key={trailer.id}
                onClick={() => setCurrentTrailerIndex(index)}
                className={`relative w-28 aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                  index === currentTrailerIndex
                    ? "ring-2 ring-amber-400 scale-105"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={trailer.thumbnail_url}
                  alt={trailer.title}
                  className="w-full h-full object-cover"
                />
                {index === currentTrailerIndex && (
                  <div className="absolute inset-0 bg-amber-400/20" />
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Featured Film Section */}
      {featuredFilm && (
        <section className="relative py-20 px-8 md:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-gradient-to-b from-amber-400 to-yellow-500 rounded-full" />
              <h2 className="text-2xl font-semibold text-slate-200">Now Streaming</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-amber-400 text-sm font-medium tracking-wider uppercase mb-2 block">
                  Featured Film
                </span>
                <h3 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                  {featuredFilm.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-slate-400">
                  <span className="text-amber-400 font-semibold">★ {featuredFilm.rating}</span>
                  <span>{featuredFilm.year}</span>
                  <span>{featuredFilm.duration}</span>
                  <span>{featuredFilm.genre.join(" • ")}</span>
                </div>
                <p className="text-slate-400 leading-relaxed mb-8 line-clamp-3">
                  {featuredFilm.synopsis}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to={`/films/${featuredFilm.id}`}>
                    <Button className="bg-gradient-to-r from-amber-400 to-yellow-500 text-[#020204] hover:from-amber-300 hover:to-yellow-400 px-8 py-5 rounded-full font-semibold flex items-center gap-2">
                      <Play className="w-5 h-5 fill-[#020204]" />
                      Play Now
                    </Button>
                  </Link>
                  <Button
                    onClick={() => handleAddToWatchlist(featuredFilm.id)}
                    className="bg-white/10 text-white hover:bg-white/20 px-6 py-5 rounded-full backdrop-blur-md border border-white/10 flex items-center gap-2"
                  >
                    {watchlist.includes(featuredFilm.id) ? (
                      <>
                        <Check className="w-5 h-5" />
                        In Watchlist
                      </>
                    ) : (
                      <>
                        <Plus className="w-5 h-5" />
                        Add to List
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <Link to={`/films/${featuredFilm.id}`} className="block">
                  <div className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer">
                    <img
                      src={featuredFilm.backdrop_url}
                      alt={featuredFilm.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020204]/80 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/20">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </div>
                    </div>
                  </div>
                </Link>
                {/* Decorative glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-3xl blur-3xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Category Rows */}
      <section className="relative z-20 pb-20">
        {["Trending Now", "New on Block Moon", "Award Winners", "Sci-Fi", "Drama", "Action", "Thriller", "Comedy", "International Cinema", "Independent Picks", "Festival Selections"].map(category => {
          const categoryFilms = getFilmsByCategory(category);
          if (categoryFilms.length === 0) return null;

          return (
            <CategoryRow
              key={category}
              title={category}
              films={categoryFilms}
              watchlist={watchlist}
              onWatchlistChange={fetchData}
            />
          );
        })}
      </section>
    </div>
  );
};

const CategoryRow = ({ title, films, watchlist, onWatchlistChange }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 600;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="category-row mb-10 group/row" data-testid={`category-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center gap-3 mb-5 px-8 md:px-16">
        <div className="w-1 h-6 bg-gradient-to-b from-amber-400/80 to-transparent rounded-full" />
        <h2 className="text-xl font-semibold text-slate-100">
          {title}
        </h2>
      </div>
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#020204]/90 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/10 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white/10"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        )}

        {/* Films Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto pb-4 px-8 md:px-16 scrollbar-hide snap-x"
        >
          {films.map((film) => (
            <div key={film.id} className="flex-shrink-0 w-[180px] snap-start">
              <FilmCard
                film={film}
                inWatchlist={watchlist.includes(film.id)}
                onWatchlistChange={onWatchlistChange}
              />
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#020204]/90 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/10 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white/10"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FilmsPage;
