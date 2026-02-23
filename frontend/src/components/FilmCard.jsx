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
        className="relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {/* Image */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#111] animate-pulse" />
        )}
        <img
          src={film.poster_url}
          alt={film.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          } ${isHovered ? "scale-110" : "scale-100"}`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`} />

        {/* Rating Badge */}
        {film.rating > 0 && (
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-semibold text-yellow-400 flex items-center gap-1">
            ★ {film.rating.toFixed(1)}
          </div>
        )}

        {/* Hover Content */}
        <div className={`absolute inset-0 flex flex-col justify-end p-3 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center gap-2 mb-2">
            <button
              data-testid={`play-button-${film.id}`}
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform"
              onClick={(e) => e.preventDefault()}
            >
              <Play className="w-4 h-4 text-black fill-black ml-0.5" />
            </button>
            <button
              data-testid={`watchlist-button-${film.id}`}
              onClick={handleWatchlistToggle}
              className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              {isInWatchlist ? (
                <Check className="w-4 h-4 text-white" />
              ) : (
                <Plus className="w-4 h-4 text-white" />
              )}
            </button>
          </div>
          <h3 className="font-semibold text-white text-sm line-clamp-1">{film.title}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
            <span>{film.year}</span>
            <span>•</span>
            <span>{film.duration}</span>
          </div>
        </div>

        {/* Bottom Gradient (Always Visible) */}
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
      </motion.div>
    </Link>
  );
};

export default FilmCard;
