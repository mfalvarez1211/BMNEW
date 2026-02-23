import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, ChevronLeft, ChevronRight, Check, Star, Users, Film, Sparkles, ArrowRight, Clock } from "lucide-react";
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
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [user, token]);

  useEffect(() => {
    if (featuredTrailers.length > 1) {
      const interval = setInterval(() => {
        setCurrentTrailerIndex((prev) => (prev + 1) % featuredTrailers.length);
      }, 6000);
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
      setFeaturedTrailers(trailersRes.data.slice(0, 3));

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

  const handleAddToWatchlist = async (filmId) => {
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

  const getFilmsByCategory = (category) => films.filter(film => film.category?.includes(category));

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030303] pt-16">
        <div className="h-screen bg-[#0a0a0a] animate-pulse" />
      </div>
    );
  }

  const currentTrailer = featuredTrailers[currentTrailerIndex];

  return (
    <div data-testid="films-page" className="min-h-screen bg-[#030303]">
      {/* Hero Trailer Carousel */}
      {featuredTrailers.length > 0 && (
        <section className="relative h-screen min-h-[700px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrailerIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div
                className="absolute inset-0 scale-105"
                style={{
                  backgroundImage: `url(${currentTrailer.thumbnail_url})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/50" />
            </motion.div>
          </AnimatePresence>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-[1800px] mx-auto px-5 md:px-8 w-full">
              <div className="max-w-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTrailerIndex}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <span className="px-3 py-1.5 text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-md">
                        Now Streaming
                      </span>
                      <span className="flex items-center gap-1.5 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        {currentTrailer.duration}
                      </span>
                    </div>
                    
                    <h1
                      data-testid="featured-trailer-title"
                      className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-[1.05] tracking-tight"
                    >
                      {currentTrailer.title}
                    </h1>
                    
                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
                      {currentTrailer.logline}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-4">
                      <Link to={`/trailers/${currentTrailer.id}`}>
                        <Button
                          data-testid="hero-watch-btn"
                          className="bg-white text-black hover:bg-slate-100 px-8 py-6 rounded-xl font-bold text-base flex items-center gap-2.5 shadow-2xl hover:shadow-white/20 transition-all group"
                        >
                          <Play className="w-5 h-5 fill-black" />
                          Watch Now
                        </Button>
                      </Link>
                      <Button
                        className="bg-white/10 text-white hover:bg-white/20 px-7 py-6 rounded-xl font-semibold text-base backdrop-blur-xl border border-white/10 flex items-center gap-2"
                      >
                        <Plus className="w-5 h-5" />
                        My List
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Trailer Indicators */}
                <div className="flex items-center gap-3 mt-12">
                  {featuredTrailers.map((_, index) => (
                    <button
                      key={index}
                      data-testid={`trailer-indicator-${index}`}
                      onClick={() => setCurrentTrailerIndex(index)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        index === currentTrailerIndex
                          ? "w-12 bg-gradient-to-r from-rose-500 to-purple-600"
                          : "w-6 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="absolute bottom-8 right-8 z-20 hidden lg:flex items-end gap-3">
            {featuredTrailers.map((trailer, index) => (
              <motion.button
                key={trailer.id}
                onClick={() => setCurrentTrailerIndex(index)}
                whileHover={{ y: -5 }}
                className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
                  index === currentTrailerIndex
                    ? "w-40 h-24 ring-2 ring-rose-500 ring-offset-2 ring-offset-[#030303]"
                    : "w-32 h-20 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={trailer.thumbnail_url}
                  alt={trailer.title}
                  className="w-full h-full object-cover"
                />
                {index === currentTrailerIndex && (
                  <div className="absolute inset-0 border-2 border-rose-500 rounded-xl" />
                )}
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* Social Proof Bar */}
      <section className="relative z-20 bg-[#0a0a0a] border-y border-white/5">
        <div className="max-w-[1800px] mx-auto px-5 md:px-8 py-8">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex items-center gap-8 md:gap-12">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-600/20 flex items-center justify-center">
                  <Film className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">500+</p>
                  <p className="text-sm text-slate-500">Premium Films</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-600/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">50K+</p>
                  <p className="text-sm text-slate-500">Active Users</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-600/20 flex items-center justify-center">
                  <Star className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">4.9</p>
                  <p className="text-sm text-slate-500">User Rating</p>
                </div>
              </div>
            </div>
            {!user && (
              <Link to="/auth?mode=register">
                <Button
                  data-testid="social-proof-trial-btn"
                  className="bg-gradient-to-r from-rose-500 to-purple-600 text-white hover:opacity-90 px-6 py-5 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-rose-500/25"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Featured Film */}
      {featuredFilm && (
        <section className="relative py-16 px-5 md:px-8">
          <div className="max-w-[1800px] mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="w-5 h-5 text-rose-400" />
              <h2 className="text-xl font-bold text-white">Editor's Pick</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
              <div className="lg:col-span-2 order-2 lg:order-1">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="flex items-center gap-1 text-rose-400 font-semibold">
                      <Star className="w-4 h-4 fill-rose-400" />
                      {featuredFilm.rating}
                    </span>
                    <span className="text-slate-500">|</span>
                    <span className="text-slate-400">{featuredFilm.year}</span>
                    <span className="text-slate-500">|</span>
                    <span className="text-slate-400">{featuredFilm.duration}</span>
                  </div>
                  
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                    {featuredFilm.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-5">
                    {featuredFilm.genre.map((g) => (
                      <span key={g} className="px-3 py-1 text-sm bg-white/5 text-slate-300 rounded-lg">
                        {g}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-slate-400 leading-relaxed mb-8">
                    {featuredFilm.synopsis}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <Link to={`/films/${featuredFilm.id}`}>
                      <Button className="bg-white text-black hover:bg-slate-100 px-7 py-5 rounded-xl font-bold flex items-center gap-2">
                        <Play className="w-5 h-5 fill-black" />
                        Play Now
                      </Button>
                    </Link>
                    <Button
                      onClick={() => handleAddToWatchlist(featuredFilm.id)}
                      className="bg-white/10 text-white hover:bg-white/20 px-6 py-5 rounded-xl font-semibold border border-white/10 flex items-center gap-2"
                    >
                      {watchlist.includes(featuredFilm.id) ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      {watchlist.includes(featuredFilm.id) ? "In List" : "My List"}
                    </Button>
                  </div>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-3 order-1 lg:order-2"
              >
                <Link to={`/films/${featuredFilm.id}`} className="block group">
                  <div className="relative aspect-video rounded-2xl overflow-hidden">
                    <img
                      src={featuredFilm.backdrop_url}
                      alt={featuredFilm.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                      </motion.div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      {!user && (
        <section className="relative py-16 px-5 md:px-8 overflow-hidden">
          <div className="max-w-[1800px] mx-auto">
            <div className="relative bg-gradient-to-r from-rose-500/10 via-purple-500/10 to-rose-500/10 rounded-3xl p-8 md:p-12 border border-white/5 overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                    Ready to start watching?
                  </h3>
                  <p className="text-slate-400 text-lg">
                    Join thousands of film enthusiasts. Start your free trial today.
                  </p>
                </div>
                <Link to="/auth?mode=register">
                  <Button
                    data-testid="cta-trial-btn"
                    className="bg-white text-black hover:bg-slate-100 px-8 py-6 rounded-xl font-bold text-base flex items-center gap-2 whitespace-nowrap shadow-xl"
                  >
                    Start Free Trial
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Film Categories */}
      <section className="pb-20">
        {["Trending Now", "New on Block Moon", "Award Winners", "Sci-Fi", "Drama", "Action", "Thriller", "Comedy"].map(category => {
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
      scrollRef.current.scrollBy({
        left: direction === "left" ? -500 : 500,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="mb-10 group/row" data-testid={`category-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center gap-3 mb-5 px-5 md:px-8">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <ChevronRight className="w-5 h-5 text-slate-600" />
      </div>
      
      <div className="relative">
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-black/80 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/10 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white/10"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto pb-4 px-5 md:px-8 scrollbar-hide snap-x"
        >
          {films.map((film) => (
            <div key={film.id} className="flex-shrink-0 w-[170px] snap-start">
              <FilmCard
                film={film}
                inWatchlist={watchlist.includes(film.id)}
                onWatchlistChange={onWatchlistChange}
              />
            </div>
          ))}
        </div>

        {showRightArrow && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 bg-black/80 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/10 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-white/10"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FilmsPage;
