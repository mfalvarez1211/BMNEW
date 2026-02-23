import { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Clock } from "lucide-react";
import { motion } from "framer-motion";

const TrailerCard = ({ trailer }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Link to={`/trailers/${trailer.id}`} data-testid={`trailer-card-${trailer.id}`}>
      <motion.div
        className="relative aspect-video rounded-lg overflow-hidden cursor-pointer border border-white/5 group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        style={{
          boxShadow: isHovered ? "0 10px 40px -10px rgba(0, 0, 0, 0.6)" : "none"
        }}
      >
        {/* Thumbnail */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-background-surface skeleton" />
        )}
        <img
          src={trailer.thumbnail_url}
          alt={trailer.title}
          className={`w-full h-full object-cover transition-all duration-300 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          } ${isHovered ? "scale-105" : "scale-100"}`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Play Button Overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

        {/* Duration Badge */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-slate-300 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {trailer.duration}
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-body font-semibold text-white text-sm md:text-base line-clamp-1 mb-1">
            {trailer.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2">
            {trailer.logline}
          </p>
          <div className="mt-2">
            <span className="px-2 py-0.5 text-xs bg-white/10 rounded text-slate-400">
              {trailer.category}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default TrailerCard;
