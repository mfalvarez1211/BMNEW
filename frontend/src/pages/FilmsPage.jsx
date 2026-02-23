import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Play, Plus, Info, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import FilmCard from "@/components/FilmCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const FilmsPage = () => {
  const [featuredFilm, setFeaturedFilm] = useState(null);
  const [films, setFilms] = useState([]);
  const [categories, setCategories] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [user, token]);

  const fetchData = async () => {
    try {
      const [featuredRes, filmsRes] = await Promise.all([
        axios.get(`${API}/films/featured`),
        axios.get(`${API}/films`)
      ]);
      
      setFeaturedFilm(featuredRes.data);
      setFilms(filmsRes.data);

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
        <div className="h-[85vh] bg-background-surface skeleton" />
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

  return (
    <div data-testid="films-page" className="min-h-screen bg-[#020204]">
      {/* Hero Section */}
      {featuredFilm && (
        <section className="hero-section relative h-[85vh] min-h-[600px]">
          {/* Backdrop */}
          <div
            className="hero-backdrop absolute inset-0"
            style={{
              backgroundImage: `url(${featuredFilm.backdrop_url})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          />
          <div className="hero-overlay absolute inset-0" />

          {/* Content */}
          <div className="hero-content relative z-10 h-full flex flex-col justify-end px-8 md:px-16 pb-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <h1
                data-testid="featured-film-title"
                className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-none"
              >
                {featuredFilm.title}
              </h1>
              <div className="flex items-center gap-4 mb-4 text-sm text-slate-300">
                <span className="text-yellow-400">★ {featuredFilm.rating}</span>
                <span>{featuredFilm.year}</span>
                <span>{featuredFilm.duration}</span>
                <span>{featuredFilm.genre.join(" • ")}</span>
              </div>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-6 line-clamp-3">
                {featuredFilm.synopsis}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to={`/films/${featuredFilm.id}`}>
                  <Button
                    data-testid="hero-play-button"
                    className="btn-primary flex items-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    Play
                  </Button>
                </Link>
                <Button
                  data-testid="hero-watchlist-button"
                  onClick={() => handleAddToWatchlist(featuredFilm.id)}
                  className="btn-secondary flex items-center gap-2"
                >
                  {watchlist.includes(featuredFilm.id) ? (
                    <>
                      <Check className="w-5 h-5" />
                      In Watchlist
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Add to Watchlist
                    </>
                  )}
                </Button>
                <Link to={`/films/${featuredFilm.id}`}>
                  <Button
                    data-testid="hero-info-button"
                    variant="ghost"
                    className="text-white hover:bg-white/10 flex items-center gap-2"
                  >
                    <Info className="w-5 h-5" />
                    More Info
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Category Rows */}
      <section className="relative z-20 -mt-20 pb-20">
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
    <div className="category-row mb-8 group/row" data-testid={`category-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <h2 className="category-title text-xl font-semibold text-slate-100 mb-4 px-8">
        {title}
      </h2>
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-4 z-10 w-12 bg-gradient-to-r from-[#020204] to-transparent flex items-center justify-start pl-2 opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>
        )}

        {/* Films Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="horizontal-scroll flex gap-4 overflow-x-auto pb-4 px-8 scrollbar-hide snap-x"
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
            className="absolute right-0 top-0 bottom-4 z-10 w-12 bg-gradient-to-l from-[#020204] to-transparent flex items-center justify-end pr-2 opacity-0 group-hover/row:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FilmsPage;
