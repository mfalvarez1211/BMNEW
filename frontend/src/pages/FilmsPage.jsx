import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, Check, Star, Clock, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const FilmsPage = () => {
  const [films, setFilms] = useState([]);
  const [featuredTrailers, setFeaturedTrailers] = useState([]);
  const [currentTrailerIndex, setCurrentTrailerIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All Films");
  const [filteredFilms, setFilteredFilms] = useState([]);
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
      }, 7000);
      return () => clearInterval(interval);
    }
  }, [featuredTrailers.length]);

  useEffect(() => {
    filterFilms();
  }, [films, selectedCategory]);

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
    if (selectedCategory === "All Films") {
      setFilteredFilms(films);
    } else if (["Trending Now", "New Releases", "Award Winners", "International", "Independent", "Festival Picks"].includes(selectedCategory)) {
      const categoryMap = {
        "Trending Now": "Trending Now",
        "New Releases": "New on Block Moon",
        "Award Winners": "Award Winners",
        "International": "International Cinema",
        "Independent": "Independent Picks",
        "Festival Picks": "Festival Selections"
      };
      setFilteredFilms(films.filter(f => f.category?.includes(categoryMap[selectedCategory])));
    } else {
      setFilteredFilms(films.filter(f => f.genre?.includes(selectedCategory)));
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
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
        <Header selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
        <div className="min-h-screen bg-[#020204] pt-16">
          <div className="h-[50vh] bg-[#0a0a0a] animate-pulse" />
          <div className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-[#111] animate-pulse rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  const currentTrailer = featuredTrailers[currentTrailerIndex];

  return (
    <>
      {/* Custom Header with Categories */}
      <Header selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
      
      <div data-testid="films-page" className="min-h-screen bg-[#020204] pt-16">
        {/* Featured Trailer Hero */}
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
                  <Link to={`/trailers/${currentTrailer.id}`}>
                    <Button className="bg-white text-black hover:bg-slate-100 px-6 py-5 rounded-lg font-semibold flex items-center gap-2">
                      <Play className="w-5 h-5 fill-black" />
                      Watch Trailer
                    </Button>
                  </Link>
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

        {/* Main Content */}
        <main className="px-6 md:px-8 lg:px-12 py-8">
          {/* Category Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {selectedCategory}
              </h2>
              <p className="text-slate-500 text-sm">
                {filteredFilms.length} film{filteredFilms.length !== 1 ? 's' : ''} available
              </p>
            </div>
          </div>

          {/* Films Grid - Large Cards */}
          {filteredFilms.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5 md:gap-6">
              {filteredFilms.map((film, index) => (
                <motion.div
                  key={film.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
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
    </>
  );
};

// Large Film Card Component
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
        {/* Poster */}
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
                className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30"
              >
                <Play className="w-6 h-6 text-white fill-white ml-1" />
              </motion.div>
            </div>
          </div>

          {/* Rating Badge */}
          {film.rating > 0 && (
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg text-sm font-semibold text-yellow-400 flex items-center gap-1 border border-white/10">
              <Star className="w-3.5 h-3.5 fill-yellow-400" />
              {film.rating.toFixed(1)}
            </div>
          )}

          {/* Watchlist Button */}
          <button
            onClick={onWatchlistToggle}
            className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center border transition-all ${
              isInWatchlist
                ? "bg-white text-black border-white"
                : "bg-black/50 text-white border-white/20 hover:bg-white/20"
            }`}
          >
            {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>

        {/* Film Info */}
        <div className="p-4">
          <h3 className="font-semibold text-white text-base mb-2 line-clamp-1 group-hover:text-slate-200">
            {film.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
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
                className="px-2 py-0.5 text-xs bg-white/5 text-slate-400 rounded border border-white/5"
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
