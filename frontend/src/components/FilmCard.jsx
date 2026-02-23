import { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Plus, Check, Info } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth, API } from "@/App";
import axios from "axios";
import { toast } from "sonner";

const FilmCard = ({ film, inWatchlist = false, onWatchlistChange }) => {
  const { user, token } = useAuth();
  const [isInWatchlist, setIsInWatchlist] = useState(inWatchlist);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleWatchlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error("Please sign in to add to watchlist");
      return;
    }

    try {
      if (isInWatchlist) {
        await axios.delete(`${API}/watchlist/${film.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWatchlist(false);
        toast.success("Removed from watchlist");
      } else {
        await axios.post(`${API}/watchlist/${film.id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWatchlist(true);
        toast.success("Added to watchlist");
      }
      onWatchlistChange?.();
    } catch (error) {
      toast.error("Failed to update watchlist");
    }
  };

  return (
    <Link to={`/films/${film.id}`} data-testid={`film-card-${film.id}`}>
      <motion.div
        className="relative aspect-[2/3] rounded-lg overflow-hidden cursor-pointer border border-white/5 group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        style={{
          boxShadow: isHovered ? "0 10px 40px -10px rgba(0, 0, 0, 0.6)" : "none"
        }}
      >
        {/* Poster Image */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-background-surface skeleton" />
        )}
        <img
          src={film.poster_url}
          alt={film.title}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Hover Content */}
        <div
          className={`absolute inset-0 flex flex-col justify-end p-4 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center gap-2 mb-3">
            <button
              data-testid={`play-button-${film.id}`}
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform"
              onClick={(e) => {
                e.preventDefault();
                // Navigate to film detail with autoplay
              }}
            >
              <Play className="w-5 h-5 text-black fill-black ml-0.5" />
            </button>
            <button
              data-testid={`watchlist-button-${film.id}`}
              onClick={handleWatchlistToggle}
              className="w-10 h-10 rounded-full bg-white/20 border border-white/40 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              {isInWatchlist ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <Plus className="w-5 h-5 text-white" />
              )}
            </button>
            <button
              data-testid={`info-button-${film.id}`}
              className="w-10 h-10 rounded-full bg-white/20 border border-white/40 flex items-center justify-center hover:bg-white/30 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Info className="w-5 h-5 text-white" />
            </button>
          </div>
          <h3 className="font-body font-semibold text-white text-sm line-clamp-1">
            {film.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
            <span>{film.year}</span>
            <span>•</span>
            <span>{film.duration}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {film.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 text-xs bg-white/10 rounded text-slate-300"
              >
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Rating Badge */}
        {film.rating > 0 && (
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-yellow-400">
            ★ {film.rating.toFixed(1)}
          </div>
        )}
      </motion.div>
    </Link>
  );
};

export default FilmCard;
