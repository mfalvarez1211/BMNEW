import { useState, useEffect } from "react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API } from "@/App";
import TrailerCard from "@/components/TrailerCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const TrailersPage = () => {
  const [featuredTrailer, setFeaturedTrailer] = useState(null);
  const [trailers, setTrailers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrailers();
  }, []);

  const fetchTrailers = async () => {
    try {
      const [featuredRes, trailersRes, categoriesRes] = await Promise.all([
        axios.get(`${API}/trailers/featured`),
        axios.get(`${API}/trailers`),
        axios.get(`${API}/trailers/categories`)
      ]);
      
      setFeaturedTrailer(featuredRes.data);
      setTrailers(trailersRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error("Error fetching trailers:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTrailersByCategory = (category) => {
    return trailers.filter(t => t.category === category);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020204] pt-16">
        <div className="h-[70vh] bg-background-surface skeleton" />
        <div className="px-8 py-8 space-y-8">
          {[1, 2, 3].map(i => (
            <div key={i}>
              <div className="h-6 w-40 bg-background-surface skeleton mb-4 rounded" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map(j => (
                  <div key={j} className="aspect-video bg-background-surface skeleton rounded-lg" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div data-testid="trailers-page" className="min-h-screen bg-[#020204]">
      {/* Featured Trailer Hero */}
      {featuredTrailer && (
        <section className="relative h-[70vh] min-h-[500px]">
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${featuredTrailer.thumbnail_url})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/60 to-transparent" />

          {/* Play Button */}
          <Link
            to={`/trailers/${featuredTrailer.id}`}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 cursor-pointer"
            >
              <Play className="w-12 h-12 text-white fill-white ml-2" />
            </motion.div>
          </Link>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <span className="text-sm text-accent-highlight font-medium uppercase tracking-wider mb-2 block">
                Featured Trailer
              </span>
              <h1
                data-testid="featured-trailer-title"
                className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
              >
                {featuredTrailer.title}
              </h1>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-6">
                {featuredTrailer.logline}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to={`/trailers/${featuredTrailer.id}`}>
                  <Button
                    data-testid="featured-watch-button"
                    className="btn-primary flex items-center gap-2"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    Watch Trailer
                  </Button>
                </Link>
                {featuredTrailer.film_id && (
                  <Link to={`/films/${featuredTrailer.film_id}`}>
                    <Button className="btn-secondary">View Full Film</Button>
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Trailer Categories */}
      <section className="px-8 py-12 space-y-12">
        {["Upcoming Releases", "Recently Added", "Most Watched", "Staff Picks", "Acquisition Spotlight", "Proof of Concept Shorts"].map(category => {
          const categoryTrailers = getTrailersByCategory(category);
          if (categoryTrailers.length === 0) return null;

          return (
            <div key={category} data-testid={`trailer-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
              <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                {category}
                {category === "Acquisition Spotlight" && (
                  <span className="text-xs bg-accent-highlight/20 text-accent-highlight px-2 py-1 rounded">
                    Industry
                  </span>
                )}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTrailers.map((trailer) => (
                  <TrailerCard key={trailer.id} trailer={trailer} />
                ))}
              </div>
            </div>
          );
        })}

        {/* All Trailers Fallback */}
        {categories.length === 0 && trailers.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-slate-100 mb-6">All Trailers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trailers.map((trailer) => (
                <TrailerCard key={trailer.id} trailer={trailer} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default TrailersPage;
