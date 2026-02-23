import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, Check, Star, Clock, ChevronRight, Filter, Grid3X3, LayoutList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";

const GENRES = [
  "All Films",
  "Trending Now",
  "New Releases",
  "Award Winners",
  "Sci-Fi",
  "Drama",
  "Action",
  "Thriller",
  "Comedy",
  "Mystery",
  "Romance",
  "Documentary",
  "International",
  "Independent",
  "Festival Picks"
];

const FilmsPage = () => {
  const [films, setFilms] = useState([]);
  const [featuredTrailers, setFeaturedTrailers] = useState([]);
  const [currentTrailerIndex, setCurrentTrailerIndex] = useState(0);
  const [selectedGenre, setSelectedGenre] = useState("All Films");
  const [filteredFilms, setFilteredFilms] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [user, token]);

  useEffect(() => {
    if (featuredTrailers.length > 1) {
      const interval = setInterval(() => {
        setCurrentTrailerIndex((prev) => (prev + 1) % featuredTrailers.length);
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [featuredTrailers.length]);

  useEffect(() => {
    filterFilms();
  }, [films, selectedGenre]);

  const fetchData = async () => {
    try {
      const [filmsRes, trailersRes] = await Promise.all([
        axios.get(`${API}/films`),
        axios.get(`${API}/trailers`)
      ]);
      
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

  const filterFilms = () => {
    if (selectedGenre === "All Films") {
      setFilteredFilms(films);
    } else if (selectedGenre === "Trending Now" || selectedGenre === "New Releases" || selectedGenre === "Award Winners" || selectedGenre === "International" || selectedGenre === "Independent" || selectedGenre === "Festival Picks") {
      const categoryMap = {
        "Trending Now": "Trending Now",
        "New Releases": "New on Block Moon",
        "Award Winners": "Award Winners",
        "International": "International Cinema",
        "Independent": "Independent Picks",
        "Festival Picks": "Festival Selections"
      };
      setFilteredFilms(films.filter(f => f.category?.includes(categoryMap[selectedGenre])));
    } else {
      setFilteredFilms(films.filter(f => f.genre?.includes(selectedGenre)));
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
      <div className="min-h-screen bg-[#020204] pt-16 flex">
        <div className="w-64 bg-[#0a0a0a] animate-pulse" />
        <div className="flex-1 p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-[2/3] bg-[#111] animate-pulse rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const currentTrailer = featuredTrailers[currentTrailerIndex];

  return (
    <div data-testid="films-page" className="min-h-screen bg-[#020204] pt-16">
      {/* Featured Trailer Hero - Compact */}
      {featuredTrailers.length > 0 && currentTrailer && (
        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrailerIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${currentTrailer.thumbnail_url})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020204] via-[#020204]/80 to-[#020204]/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-transparent to-[#020204]/60" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 h-full flex items-center px-8 md:px-12">
            <div className="max-w-xl">
              <motion.div
                key={currentTrailerIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-white/10 text-white rounded mb-4 backdrop-blur-sm border border-white/10">
                  Featured Trailer
                </span>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
                  {currentTrailer.title}
                </h1>
                <p className="text-slate-300 text-base leading-relaxed mb-6 line-clamp-2">
                  {currentTrailer.logline}
                </p>
                <div className="flex items-center gap-3">
                  <Link to={`/trailers/${currentTrailer.id}`}>
                    <Button className="bg-white text-black hover:bg-slate-100 px-6 py-5 rounded-lg font-semibold flex items-center gap-2">
                      <Play className="w-5 h-5 fill-black" />
                      Watch Trailer
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Trailer Indicators */}
          <div className="absolute bottom-6 right-8 z-20 flex gap-2">
            {featuredTrailers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTrailerIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentTrailerIndex ? "w-8 bg-white" : "w-4 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Main Content with Sidebar */}
      <div className="flex">
        {/* Genre Sidebar */}
        <aside
          data-testid="genre-sidebar"
          className={`sticky top-16 h-[calc(100vh-4rem)] bg-[#0a0a0a] border-r border-white/5 transition-all duration-300 ${
            sidebarCollapsed ? "w-16" : "w-64"
          }`}
        >
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            {!sidebarCollapsed && (
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Genres</h3>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <Filter className="w-4 h-4 text-slate-400" />
            </button>
          </div>
          
          <ScrollArea className="h-[calc(100%-60px)]">
            <nav className="p-2">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  data-testid={`genre-${genre.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setSelectedGenre(genre)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all mb-1 flex items-center gap-3 ${
                    selectedGenre === genre
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {!sidebarCollapsed && (
                    <>
                      <span className="flex-1 text-sm font-medium">{genre}</span>
                      {selectedGenre === genre && (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </>
                  )}
                  {sidebarCollapsed && (
                    <span className="text-xs">{genre.charAt(0)}</span>
                  )}
                </button>
              ))}
            </nav>
          </ScrollArea>
        </aside>

        {/* Film Grid */}
        <main className="flex-1 p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {selectedGenre}
              </h2>
              <p className="text-slate-500 text-sm">
                {filteredFilms.length} film{filteredFilms.length !== 1 ? 's' : ''} available
              </p>
            </div>
          </div>

          {/* Films Grid - 2x Bigger */}
          {filteredFilms.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
              {filteredFilms.map((film, index) => (
                <motion.div
                  key={film.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <LargeFilmCard
                    film={film}
                    isInWatchlist={watchlist.includes(film.id)}
                    onWatchlistToggle={(e) => handleAddToWatchlist(film.id, e)}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No films found in this category</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Large Film Card Component (2x bigger)
const LargeFilmCard = ({ film, isInWatchlist, onWatchlistToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link to={`/films/${film.id}`} data-testid={`film-card-${film.id}`}>
      <motion.div
        className="group relative rounded-xl overflow-hidden cursor-pointer bg-[#111] border border-white/5 hover:border-white/20 transition-all"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        {/* Poster - Large Aspect Ratio */}
        <div className="relative aspect-[2/3]">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-[#1a1a1a] animate-pulse" />
          )}
          <img
            src={film.poster_url}
            alt={film.title}
            className={`w-full h-full object-cover transition-all duration-500 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            } ${isHovered ? "scale-105 brightness-75" : "scale-100"}`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Hover Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30"
              >
                <Play className="w-7 h-7 text-white fill-white ml-1" />
              </motion.div>
            </div>
          </div>

          {/* Rating Badge */}
          {film.rating > 0 && (
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg text-sm font-semibold text-yellow-400 flex items-center gap-1 border border-white/10">
              <Star className="w-3.5 h-3.5 fill-yellow-400" />
              {film.rating.toFixed(1)}
            </div>
          )}

          {/* Watchlist Button */}
          <button
            onClick={onWatchlistToggle}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center border transition-all ${
              isInWatchlist
                ? "bg-white text-black border-white"
                : "bg-black/50 text-white border-white/20 hover:bg-white/20"
            }`}
          >
            {isInWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>
        </div>

        {/* Film Info */}
        <div className="p-4">
          <h3 className="font-semibold text-white text-lg mb-2 line-clamp-1 group-hover:text-slate-200">
            {film.title}
          </h3>
          <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
            <span>{film.year}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600" />
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {film.duration}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {film.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="px-2.5 py-1 text-xs bg-white/5 text-slate-400 rounded-md border border-white/5"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default FilmsPage;
