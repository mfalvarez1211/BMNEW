import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Play, Plus, Check, ChevronLeft, Star, Clock, Calendar, Users, Film } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import FilmCard from "@/components/FilmCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const FilmDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [film, setFilm] = useState(null);
  const [similarFilms, setSimilarFilms] = useState([]);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuth();

  useEffect(() => {
    fetchFilmDetails();
  }, [id]);

  const fetchFilmDetails = async () => {
    try {
      const [filmRes, similarRes] = await Promise.all([
        axios.get(`${API}/films/${id}`),
        axios.get(`${API}/films/${id}/similar`)
      ]);
      
      setFilm(filmRes.data);
      setSimilarFilms(similarRes.data);

      // Check watchlist status
      if (user && token) {
        try {
          const watchlistRes = await axios.get(`${API}/watchlist`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setIsInWatchlist(watchlistRes.data.some(f => f.id === id));
        } catch (e) {
          console.log("Watchlist check error:", e);
        }
      }
    } catch (error) {
      console.error("Error fetching film:", error);
      toast.error("Film not found");
      navigate("/films");
    } finally {
      setLoading(false);
    }
  };

  const handleWatchlistToggle = async () => {
    if (!user) {
      toast.error("Please sign in to add to watchlist");
      navigate("/auth");
      return;
    }

    try {
      if (isInWatchlist) {
        await axios.delete(`${API}/watchlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWatchlist(false);
        toast.success("Removed from watchlist");
      } else {
        await axios.post(`${API}/watchlist/${id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWatchlist(true);
        toast.success("Added to watchlist");
      }
    } catch (error) {
      toast.error("Failed to update watchlist");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020204] pt-16">
        <div className="h-[70vh] bg-background-surface skeleton" />
        <div className="px-8 py-8">
          <div className="h-8 w-64 bg-background-surface skeleton mb-4 rounded" />
          <div className="h-4 w-full max-w-2xl bg-background-surface skeleton rounded" />
        </div>
      </div>
    );
  }

  if (!film) return null;

  return (
    <div data-testid="film-detail-page" className="min-h-screen bg-[#020204]">
      {/* Hero with Video Player */}
      <section className="relative h-[70vh] min-h-[500px]">
        {/* Backdrop */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${film.backdrop_url})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/60 to-[#020204]/30" />

        {/* Video Player Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 cursor-pointer"
          >
            <Play className="w-12 h-12 text-white fill-white ml-2" />
          </motion.div>
        </div>

        {/* Back Button */}
        <div className="absolute top-20 left-8 z-10">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/10"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
          </Button>
        </div>
      </section>

      {/* Film Details */}
      <section className="relative z-10 -mt-32 px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Title and Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h1
                  data-testid="film-title"
                  className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
                >
                  {film.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
                  <span className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    {film.rating.toFixed(1)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {film.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {film.duration}
                  </span>
                  <div className="flex gap-2">
                    {film.genre.map((g) => (
                      <span
                        key={g}
                        className="px-2 py-1 bg-white/10 rounded text-slate-300"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  data-testid="detail-play-button"
                  className="btn-primary flex items-center gap-2"
                >
                  <Play className="w-5 h-5 fill-black" />
                  Play
                </Button>
                <Button
                  data-testid="detail-watchlist-button"
                  onClick={handleWatchlistToggle}
                  className="btn-secondary flex items-center gap-2"
                >
                  {isInWatchlist ? (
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
              </div>
            </div>

            {/* Synopsis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-lg font-semibold text-slate-200 mb-3">Synopsis</h2>
                <p className="text-slate-400 leading-relaxed text-base">
                  {film.synopsis}
                </p>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Director
                  </h3>
                  <p className="text-slate-200">{film.director}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Cast
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {film.cast.map((actor) => (
                      <span
                        key={actor}
                        className="px-3 py-1 bg-white/5 rounded-full text-sm text-slate-300"
                      >
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Similar Films */}
          {similarFilms.length > 0 && (
            <div className="mt-16">
              <h2 className="text-xl font-semibold text-slate-100 mb-6">
                More Like This
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {similarFilms.map((film) => (
                  <FilmCard key={film.id} film={film} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FilmDetailPage;
