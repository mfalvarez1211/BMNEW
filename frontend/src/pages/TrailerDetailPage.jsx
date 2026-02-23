import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Play, ChevronLeft, Clock, Film, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API } from "@/App";
import TrailerCard from "@/components/TrailerCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const TrailerDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trailer, setTrailer] = useState(null);
  const [relatedTrailers, setRelatedTrailers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrailerDetails();
  }, [id]);

  const fetchTrailerDetails = async () => {
    try {
      const [trailerRes, allTrailersRes] = await Promise.all([
        axios.get(`${API}/trailers/${id}`),
        axios.get(`${API}/trailers`)
      ]);
      
      setTrailer(trailerRes.data);
      // Get related trailers from same category
      const related = allTrailersRes.data.filter(
        t => t.id !== id && t.category === trailerRes.data.category
      ).slice(0, 6);
      setRelatedTrailers(related);
    } catch (error) {
      console.error("Error fetching trailer:", error);
      toast.error("Trailer not found");
      navigate("/trailers");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020204] pt-16">
        <div className="aspect-video max-w-5xl mx-auto bg-background-surface skeleton mt-8" />
        <div className="px-8 py-8 max-w-5xl mx-auto">
          <div className="h-8 w-64 bg-background-surface skeleton mb-4 rounded" />
          <div className="h-4 w-full bg-background-surface skeleton rounded" />
        </div>
      </div>
    );
  }

  if (!trailer) return null;

  return (
    <div data-testid="trailer-detail-page" className="min-h-screen bg-[#020204] pt-20">
      {/* Back Button */}
      <div className="px-8 mb-4">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="text-slate-400 hover:text-white hover:bg-white/10"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Trailers
        </Button>
      </div>

      {/* Video Player */}
      <section className="px-8 mb-8">
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-background-surface border border-white/5">
            {/* Thumbnail with Play Button */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${trailer.thumbnail_url})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 cursor-pointer"
              >
                <Play className="w-10 h-10 text-white fill-white ml-1" />
              </motion.div>
            </div>

            {/* Duration Badge */}
            <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-white flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {trailer.duration}
            </div>
          </div>
        </div>
      </section>

      {/* Trailer Info */}
      <section className="px-8 pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              <div>
                <span className="text-sm text-accent-highlight font-medium uppercase tracking-wider mb-2 block">
                  {trailer.category}
                </span>
                <h1
                  data-testid="trailer-title"
                  className="font-heading text-3xl md:text-4xl font-bold text-white mb-4"
                >
                  {trailer.title}
                </h1>
                <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
                  {trailer.logline}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {trailer.film_id && (
                  <Link to={`/films/${trailer.film_id}`}>
                    <Button
                      data-testid="view-film-button"
                      className="btn-primary flex items-center gap-2 w-full"
                    >
                      <Film className="w-5 h-5" />
                      View Full Film
                    </Button>
                  </Link>
                )}
                <Link to="/screenplays">
                  <Button
                    data-testid="view-screenplay-button"
                    className="btn-secondary flex items-center gap-2 w-full"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Screenplay
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Related Trailers */}
          {relatedTrailers.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-slate-100 mb-6">
                More from {trailer.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedTrailers.map((t) => (
                  <TrailerCard key={t.id} trailer={t} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default TrailerDetailPage;
