import { useState, useEffect } from "react";
import { Filter, FileText, Send, Shield } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import ScreenplayCard from "@/components/ScreenplayCard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const ScreenplaysPage = () => {
  const [screenplays, setScreenplays] = useState([]);
  const [filteredScreenplays, setFilteredScreenplays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    genre: "",
    format: "",
    budget_range: "",
    status: ""
  });
  const [producerDialogOpen, setProducerDialogOpen] = useState(false);
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchScreenplays();
  }, []);

  useEffect(() => {
    filterScreenplays();
  }, [screenplays, filters]);

  const fetchScreenplays = async () => {
    try {
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      const response = await axios.get(`${API}/screenplays`, config);
      setScreenplays(response.data);
    } catch (error) {
      console.error("Error fetching screenplays:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterScreenplays = () => {
    let filtered = [...screenplays];
    
    if (filters.genre) {
      filtered = filtered.filter(s => s.genre === filters.genre);
    }
    if (filters.format) {
      filtered = filtered.filter(s => s.format === filters.format);
    }
    if (filters.budget_range) {
      filtered = filtered.filter(s => s.budget_range === filters.budget_range);
    }
    if (filters.status) {
      filtered = filtered.filter(s => s.status === filters.status);
    }
    
    setFilteredScreenplays(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value === "all" ? "" : value
    }));
  };

  const clearFilters = () => {
    setFilters({ genre: "", format: "", budget_range: "", status: "" });
  };

  const genres = [...new Set(screenplays.map(s => s.genre))];
  const formats = [...new Set(screenplays.map(s => s.format))];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020204] pt-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-8 w-64 bg-background-surface skeleton mb-4 rounded" />
          <div className="h-4 w-96 bg-background-surface skeleton mb-8 rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-48 bg-background-surface skeleton rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="screenplays-page" className="min-h-screen bg-[#020204] pt-20">
      {/* Hero Section */}
      <section className="px-8 py-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-slate-100 mb-4">
              Acquisition-Ready Stories
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mb-8">
              Curated screenplays and concepts available for production consideration. 
              Connect with emerging voices and discover your next project.
            </p>
            <div className="flex flex-wrap gap-4">
              <Dialog open={producerDialogOpen} onOpenChange={setProducerDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    data-testid="request-producer-access-btn"
                    className="btn-primary flex items-center gap-2"
                  >
                    <Shield className="w-4 h-4" />
                    Request Producer Access
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#0A0A0C] border-white/10 text-slate-100">
                  <DialogHeader>
                    <DialogTitle className="font-heading text-xl">Request Producer Access</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Producer access allows you to view full scripts, treatments, and contact writers directly.
                    </DialogDescription>
                  </DialogHeader>
                  <ProducerAccessForm
                    onSuccess={() => {
                      setProducerDialogOpen(false);
                      toast.success("Producer access request submitted!");
                    }}
                  />
                </DialogContent>
              </Dialog>

              <Dialog open={submitDialogOpen} onOpenChange={setSubmitDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    data-testid="submit-screenplay-btn"
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Your Screenplay
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#0A0A0C] border-white/10 text-slate-100 max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="font-heading text-xl">Submit Your Screenplay</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Join the Block Moon marketplace and connect with industry producers.
                    </DialogDescription>
                  </DialogHeader>
                  <ScreenplaySubmitForm
                    onSuccess={() => {
                      setSubmitDialogOpen(false);
                      fetchScreenplays();
                      toast.success("Screenplay submitted successfully!");
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-8 py-6 border-b border-white/5 sticky top-16 z-40 bg-[#020204]/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-slate-400">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            
            <Select
              value={filters.genre || "all"}
              onValueChange={(value) => handleFilterChange("genre", value)}
            >
              <SelectTrigger
                data-testid="filter-genre"
                className="w-40 bg-white/5 border-white/10 text-slate-300"
              >
                <SelectValue placeholder="Genre" />
              </SelectTrigger>
              <SelectContent className="bg-[#0A0A0C] border-white/10 z-50">
                <SelectItem value="all">All Genres</SelectItem>
                {genres.map(g => (
                  <SelectItem key={g} value={g}>{g}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.format || "all"}
              onValueChange={(value) => handleFilterChange("format", value)}
            >
              <SelectTrigger
                data-testid="filter-format"
                className="w-40 bg-white/5 border-white/10 text-slate-300"
              >
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent className="bg-[#0A0A0C] border-white/10 z-50">
                <SelectItem value="all">All Formats</SelectItem>
                <SelectItem value="Feature">Feature</SelectItem>
                <SelectItem value="Pilot">Pilot</SelectItem>
                <SelectItem value="Short">Short</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.budget_range || "all"}
              onValueChange={(value) => handleFilterChange("budget_range", value)}
            >
              <SelectTrigger
                data-testid="filter-budget"
                className="w-40 bg-white/5 border-white/10 text-slate-300"
              >
                <SelectValue placeholder="Budget" />
              </SelectTrigger>
              <SelectContent className="bg-[#0A0A0C] border-white/10 z-50">
                <SelectItem value="all">All Budgets</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Mid">Mid</SelectItem>
                <SelectItem value="High">High</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.status || "all"}
              onValueChange={(value) => handleFilterChange("status", value)}
            >
              <SelectTrigger
                data-testid="filter-status"
                className="w-40 bg-white/5 border-white/10 text-slate-300"
              >
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-[#0A0A0C] border-white/10 z-50">
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Optioned">Optioned</SelectItem>
                <SelectItem value="In Talks">In Talks</SelectItem>
              </SelectContent>
            </Select>

            {(filters.genre || filters.format || filters.budget_range || filters.status) && (
              <Button
                variant="ghost"
                onClick={clearFilters}
                className="text-slate-400 hover:text-slate-100"
              >
                Clear all
              </Button>
            )}

            <span className="ml-auto text-sm text-slate-500">
              {filteredScreenplays.length} screenplay{filteredScreenplays.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </section>

      {/* Screenplays Grid */}
      <section className="px-8 py-12">
        <div className="max-w-7xl mx-auto">
          {filteredScreenplays.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredScreenplays.map((screenplay, index) => (
                <motion.div
                  key={screenplay.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <ScreenplayCard screenplay={screenplay} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-slate-400 mb-2">No screenplays found</h3>
              <p className="text-slate-500">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// Producer Access Form Component
const ProducerAccessForm = ({ onSuccess }) => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ company: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("Please sign in to request producer access");
      navigate("/auth");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(
        `${API}/producer-access/request`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to submit request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div>
        <Label className="text-slate-300">Company/Production House</Label>
        <Input
          data-testid="producer-company-input"
          value={formData.company}
          onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
          placeholder="Your company name"
          className="bg-white/5 border-white/10 text-slate-100 mt-1"
        />
      </div>
      <div>
        <Label className="text-slate-300">Message (Optional)</Label>
        <Textarea
          data-testid="producer-message-input"
          value={formData.message}
          onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
          placeholder="Tell us about your interest..."
          className="bg-white/5 border-white/10 text-slate-100 mt-1 min-h-[100px]"
        />
      </div>
      <Button
        type="submit"
        data-testid="producer-submit-btn"
        disabled={submitting}
        className="btn-primary w-full"
      >
        {submitting ? "Submitting..." : "Submit Request"}
      </Button>
    </form>
  );
};

// Screenplay Submit Form Component
const ScreenplaySubmitForm = ({ onSuccess }) => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    logline: "",
    synopsis: "",
    genre: "",
    format: "Feature",
    page_count: "",
    budget_range: "Mid",
    tone_comparison: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error("Please sign in to submit a screenplay");
      navigate("/auth");
      return;
    }

    if (!formData.title || !formData.logline || !formData.synopsis || !formData.genre) {
      toast.error("Please fill in all required fields");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(
        `${API}/screenplays/submit`,
        { ...formData, page_count: parseInt(formData.page_count) || 0 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to submit screenplay");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4 max-h-[60vh] overflow-y-auto pr-2">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Label className="text-slate-300">Title *</Label>
          <Input
            data-testid="screenplay-title-input"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Your screenplay title"
            className="bg-white/5 border-white/10 text-slate-100 mt-1"
            required
          />
        </div>
        <div className="col-span-2">
          <Label className="text-slate-300">Logline *</Label>
          <Textarea
            data-testid="screenplay-logline-input"
            value={formData.logline}
            onChange={(e) => setFormData(prev => ({ ...prev, logline: e.target.value }))}
            placeholder="One sentence pitch..."
            className="bg-white/5 border-white/10 text-slate-100 mt-1"
            required
          />
        </div>
        <div className="col-span-2">
          <Label className="text-slate-300">Synopsis *</Label>
          <Textarea
            data-testid="screenplay-synopsis-input"
            value={formData.synopsis}
            onChange={(e) => setFormData(prev => ({ ...prev, synopsis: e.target.value }))}
            placeholder="Full story synopsis..."
            className="bg-white/5 border-white/10 text-slate-100 mt-1 min-h-[100px]"
            required
          />
        </div>
        <div>
          <Label className="text-slate-300">Genre *</Label>
          <Input
            data-testid="screenplay-genre-input"
            value={formData.genre}
            onChange={(e) => setFormData(prev => ({ ...prev, genre: e.target.value }))}
            placeholder="e.g., Sci-Fi Thriller"
            className="bg-white/5 border-white/10 text-slate-100 mt-1"
            required
          />
        </div>
        <div>
          <Label className="text-slate-300">Format</Label>
          <Select
            value={formData.format}
            onValueChange={(value) => setFormData(prev => ({ ...prev, format: value }))}
          >
            <SelectTrigger className="bg-white/5 border-white/10 text-slate-100 mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#0A0A0C] border-white/10">
              <SelectItem value="Feature">Feature</SelectItem>
              <SelectItem value="Pilot">Pilot</SelectItem>
              <SelectItem value="Short">Short</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-slate-300">Page Count</Label>
          <Input
            data-testid="screenplay-pagecount-input"
            type="number"
            value={formData.page_count}
            onChange={(e) => setFormData(prev => ({ ...prev, page_count: e.target.value }))}
            placeholder="e.g., 110"
            className="bg-white/5 border-white/10 text-slate-100 mt-1"
          />
        </div>
        <div>
          <Label className="text-slate-300">Budget Range</Label>
          <Select
            value={formData.budget_range}
            onValueChange={(value) => setFormData(prev => ({ ...prev, budget_range: value }))}
          >
            <SelectTrigger className="bg-white/5 border-white/10 text-slate-100 mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#0A0A0C] border-white/10">
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Mid">Mid</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2">
          <Label className="text-slate-300">Tone Comparison</Label>
          <Input
            data-testid="screenplay-tone-input"
            value={formData.tone_comparison}
            onChange={(e) => setFormData(prev => ({ ...prev, tone_comparison: e.target.value }))}
            placeholder="e.g., In the vein of Inception meets The Matrix"
            className="bg-white/5 border-white/10 text-slate-100 mt-1"
          />
        </div>
      </div>
      <Button
        type="submit"
        data-testid="screenplay-submit-btn"
        disabled={submitting}
        className="btn-primary w-full"
      >
        {submitting ? "Submitting..." : "Submit Screenplay"}
      </Button>
    </form>
  );
};

export default ScreenplaysPage;
