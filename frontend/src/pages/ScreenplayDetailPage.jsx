import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ChevronLeft, FileText, Film, Clock, DollarSign, 
  Download, MessageSquare, Bookmark, Play, Lock, Shield 
} from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ScreenplayDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [screenplay, setScreenplay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { user, token } = useAuth();

  const isProducer = user?.role === "producer";

  useEffect(() => {
    fetchScreenplayDetails();
  }, [id, token]);

  const fetchScreenplayDetails = async () => {
    try {
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      const response = await axios.get(`${API}/screenplays/${id}`, config);
      setScreenplay(response.data);
    } catch (error) {
      console.error("Error fetching screenplay:", error);
      toast.error("Screenplay not found");
      navigate("/screenplays");
    } finally {
      setLoading(false);
    }
  };

  const handleInquiry = async () => {
    if (!user) {
      toast.error("Please sign in to send an inquiry");
      navigate("/auth");
      return;
    }

    if (!inquiryMessage.trim()) {
      toast.error("Please enter a message");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(
        `${API}/screenplays/${id}/inquiry`,
        { screenplay_id: id, message: inquiryMessage },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Inquiry sent successfully!");
      setInquiryOpen(false);
      setInquiryMessage("");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to send inquiry");
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Available":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "Optioned":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "In Talks":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020204] pt-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="h-8 w-64 bg-background-surface skeleton mb-4 rounded" />
          <div className="h-4 w-full bg-background-surface skeleton mb-8 rounded" />
          <div className="h-64 bg-background-surface skeleton rounded-lg" />
        </div>
      </div>
    );
  }

  if (!screenplay) return null;

  return (
    <div data-testid="screenplay-detail-page" className="min-h-screen bg-[#020204] pt-20">
      {/* Back Button */}
      <div className="px-8 mb-4">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="text-slate-400 hover:text-white hover:bg-white/10"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to Screenplays
        </Button>
      </div>

      <section className="px-8 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Badge
                    variant="outline"
                    className={getStatusBadgeClass(screenplay.status)}
                  >
                    {screenplay.status}
                  </Badge>
                  <span className="text-sm text-slate-500">
                    {screenplay.format} • {screenplay.page_count} pages
                  </span>
                </div>
                <h1
                  data-testid="screenplay-title"
                  className="font-heading text-3xl md:text-4xl font-bold text-white mb-3"
                >
                  {screenplay.title}
                </h1>
                <p className="text-slate-400 mb-4">
                  by <span className="text-slate-300">{screenplay.writer_name || "Anonymous"}</span>
                </p>
              </div>
            </div>

            {/* Logline */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/5 mb-8">
              <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Logline
              </h2>
              <p className="text-lg text-slate-200 leading-relaxed italic">
                "{screenplay.logline}"
              </p>
            </div>

            {/* Meta Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Film className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider">Genre</span>
                </div>
                <p className="text-slate-200 font-medium">{screenplay.genre}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <FileText className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider">Format</span>
                </div>
                <p className="text-slate-200 font-medium">{screenplay.format}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider">Pages</span>
                </div>
                <p className="text-slate-200 font-medium">{screenplay.page_count}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider">Budget</span>
                </div>
                <p className="text-slate-200 font-medium">{screenplay.budget_range}</p>
              </div>
            </div>

            {/* Synopsis */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-slate-200 mb-4">Synopsis</h2>
              <p className="text-slate-400 leading-relaxed whitespace-pre-line">
                {screenplay.synopsis}
              </p>
            </div>

            {/* Tone Comparison */}
            {screenplay.tone_comparison && (
              <div className="bg-background-surface rounded-lg p-6 border border-white/5 mb-8">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Tone Comparison
                </h2>
                <p className="text-slate-300 italic">"{screenplay.tone_comparison}"</p>
              </div>
            )}

            {/* Materials Section */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/5 mb-8">
              <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Attached Materials
              </h2>

              {isProducer ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {screenplay.pdf_url && (
                    <a
                      href={screenplay.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                    >
                      <Download className="w-5 h-5 text-accent-highlight" />
                      <span className="text-slate-300">Script PDF</span>
                    </a>
                  )}
                  {screenplay.treatment_url && (
                    <a
                      href={screenplay.treatment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                    >
                      <Download className="w-5 h-5 text-accent-highlight" />
                      <span className="text-slate-300">Treatment</span>
                    </a>
                  )}
                  {screenplay.pitch_deck_url && (
                    <a
                      href={screenplay.pitch_deck_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                    >
                      <Download className="w-5 h-5 text-accent-highlight" />
                      <span className="text-slate-300">Pitch Deck</span>
                    </a>
                  )}
                  {screenplay.proof_of_concept_url && (
                    <a
                      href={screenplay.proof_of_concept_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                    >
                      <Play className="w-5 h-5 text-accent-highlight" />
                      <span className="text-slate-300">Proof of Concept</span>
                    </a>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-4 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <Lock className="w-6 h-6 text-amber-400" />
                  <div>
                    <p className="text-amber-300 font-medium">Producer Access Required</p>
                    <p className="text-amber-400/70 text-sm">
                      Request producer access to view and download materials.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <Dialog open={inquiryOpen} onOpenChange={setInquiryOpen}>
                <DialogTrigger asChild>
                  <Button
                    data-testid="request-meeting-btn"
                    className="btn-primary flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Request Meeting
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#0A0A0C] border-white/10 text-slate-100">
                  <DialogHeader>
                    <DialogTitle className="font-heading text-xl">Send Inquiry</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Express your interest in "{screenplay.title}"
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <Textarea
                      data-testid="inquiry-message"
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="Tell the writer about your interest, your production company, and any questions you have..."
                      className="bg-white/5 border-white/10 text-slate-100 min-h-[150px]"
                    />
                    <Button
                      onClick={handleInquiry}
                      disabled={submitting}
                      className="btn-primary w-full"
                    >
                      {submitting ? "Sending..." : "Send Inquiry"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              {!isProducer && (
                <Link to="/screenplays">
                  <Button
                    data-testid="request-materials-btn"
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Shield className="w-4 h-4" />
                    Request Materials
                  </Button>
                </Link>
              )}

              <Button
                variant="ghost"
                className="text-slate-400 hover:text-white hover:bg-white/10 flex items-center gap-2"
              >
                <Bookmark className="w-4 h-4" />
                Save
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ScreenplayDetailPage;
