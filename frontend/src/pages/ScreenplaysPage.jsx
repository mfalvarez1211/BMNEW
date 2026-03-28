import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FileText, Search, ChevronDown, Lock, Star, BookOpen, 
  ArrowRight, Bookmark, Eye, TrendingUp, Award, Users,
  Clock, DollarSign, Filter, X, Grid, List, ChevronLeft, ChevronRight
} from "lucide-react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// Script Preview Modal Component
const ScriptPreviewModal = ({ screenplay, isOpen, onClose, user, navigate }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;
  
  if (!isOpen || !screenplay) return null;

  // Generate sample script content based on the screenplay data
  const generateScriptPages = () => {
    const title = screenplay.title?.toUpperCase() || "UNTITLED";
    const writer = screenplay.writer_name || screenplay.writer || "Unknown Writer";
    const genre = screenplay.genre || "Drama";
    const logline = screenplay.logline || "";
    const synopsis = screenplay.synopsis || screenplay.logline || "";
    
    // Create realistic screenplay-formatted pages
    const pages = [
      // Page 1 - Title Page
      {
        content: `












                                    ${title}

                                       by

                                   ${writer}










                                                    
                                                    Draft: First Draft
                                                    ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                                    
                                                    Block Moon Studio
                                                    contact@blockmoonstudio.com`
      },
      // Page 2 - Opening Scene
      {
        content: `FADE IN:

EXT. ${getRandomLocation(genre)} - ${getRandomTimeOfDay()}

${generateSceneDescription(synopsis, 1)}

                              ${getRandomCharacterName(1).toUpperCase()}
                    ${generateDialogue(synopsis, 1)}

${generateAction(synopsis, 1)}

                              ${getRandomCharacterName(2).toUpperCase()}
                    ${generateDialogue(synopsis, 2)}

${generateAction(synopsis, 2)}

                                                              CUT TO:`
      },
      // Page 3 - Continuation
      {
        content: `INT. ${getRandomInteriorLocation(genre)} - CONTINUOUS

${generateSceneDescription(synopsis, 2)}

                              ${getRandomCharacterName(1).toUpperCase()}
                         (${getRandomParenthetical()})
                    ${generateDialogue(synopsis, 3)}

${generateAction(synopsis, 3)}

                              ${getRandomCharacterName(3).toUpperCase()}
                    ${generateDialogue(synopsis, 4)}

${getRandomCharacterName(1).toUpperCase()} moves closer, tension building.

                              ${getRandomCharacterName(1).toUpperCase()} (CONT'D)
                    ${generateDialogue(synopsis, 5)}

                                                              FADE OUT.

                              END OF SAMPLE`
      }
    ];
    
    return pages;
  };

  // Helper functions to generate realistic script content
  function getRandomLocation(genre) {
    const locations = {
      "Thriller": ["ABANDONED WAREHOUSE", "DARK ALLEY", "ROOFTOP", "UNDERGROUND PARKING"],
      "Drama": ["SUBURBAN HOME", "HOSPITAL ROOM", "COURTHOUSE", "FAMILY KITCHEN"],
      "Sci-Fi": ["SPACE STATION", "LABORATORY", "ALIEN LANDSCAPE", "FUTURE CITYSCAPE"],
      "Horror": ["OLD MANSION", "FOGGY CEMETERY", "ISOLATED CABIN", "DARK FOREST"],
      "Comedy": ["COFFEE SHOP", "OFFICE BUILDING", "BEACH", "APARTMENT COMPLEX"],
      "Action": ["DOWNTOWN STREETS", "MILITARY BASE", "JUNGLE", "SKYSCRAPER"],
      "Romance": ["PARIS CAFÉ", "BEACH SUNSET", "ROOFTOP GARDEN", "BOOKSTORE"],
      "default": ["CITY STREET", "OFFICE", "HOME", "PARK"]
    };
    const genreKey = Object.keys(locations).find(k => genre?.toLowerCase().includes(k.toLowerCase())) || "default";
    const locs = locations[genreKey];
    return locs[Math.floor(Math.random() * locs.length)];
  }

  function getRandomInteriorLocation(genre) {
    const locations = {
      "Thriller": ["SAFE HOUSE", "INTERROGATION ROOM", "SURVEILLANCE VAN"],
      "Drama": ["LIVING ROOM", "HOSPITAL CORRIDOR", "OFFICE"],
      "Sci-Fi": ["CONTROL ROOM", "CRYO CHAMBER", "COMMAND BRIDGE"],
      "default": ["OFFICE", "LIVING ROOM", "HALLWAY"]
    };
    const genreKey = Object.keys(locations).find(k => genre?.toLowerCase().includes(k.toLowerCase())) || "default";
    const locs = locations[genreKey];
    return locs[Math.floor(Math.random() * locs.length)];
  }

  function getRandomTimeOfDay() {
    const times = ["DAY", "NIGHT", "DUSK", "DAWN", "MORNING", "EVENING"];
    return times[Math.floor(Math.random() * times.length)];
  }

  function getRandomCharacterName(index) {
    const names = ["ALEX", "MORGAN", "JAMES", "SARAH", "DETECTIVE CHEN", "DR. REEVES", "MAYA", "COLE"];
    return names[index % names.length];
  }

  function getRandomParenthetical() {
    const parentheticals = ["quietly", "with urgency", "hesitant", "firm", "emotional", "whispering"];
    return parentheticals[Math.floor(Math.random() * parentheticals.length)];
  }

  function generateSceneDescription(synopsis, variant) {
    const synopsisWords = synopsis.split(' ').slice(0, 30).join(' ');
    const descriptions = [
      `The camera slowly pans across the scene. We see hints of what's to come - ${synopsisWords.slice(0, 100)}...`,
      `Shadows dance across the walls. The atmosphere is tense, charged with unspoken words and hidden secrets.`,
      `A moment of stillness. Then, movement. Everything is about to change.`
    ];
    return descriptions[variant % descriptions.length];
  }

  function generateDialogue(synopsis, variant) {
    const words = synopsis.split(' ');
    const dialogues = [
      "You don't understand what's at stake here.",
      "I've seen things... things that can't be explained.",
      "There's no going back after this.",
      "Trust me. I know what I'm doing.",
      "This changes everything we thought we knew."
    ];
    return dialogues[variant % dialogues.length];
  }

  function generateAction(synopsis, variant) {
    const actions = [
      "A beat. The weight of the moment hangs in the air.",
      "They exchange a knowing look.",
      "The tension is palpable. Neither wants to make the first move."
    ];
    return actions[variant % actions.length];
  }

  const pages = generateScriptPages();

  const handleRequest = () => {
    if (!user) {
      toast.error("Please sign in to request access");
      navigate("/auth");
      return;
    }
    toast.success("Full script access requested!");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-[#0F0F11] border border-[#C9A961]/30"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[#C9A961]/20 bg-[#0a0a0b]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#C9A961]/10 flex items-center justify-center border border-[#C9A961]/30">
                <FileText className="w-5 h-5 text-[#C9A961]" />
              </div>
              <div>
                <h3 className="text-lg text-white" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>
                  {screenplay.title}
                </h3>
                <p className="text-xs text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Sample Preview • {screenplay.writer_name || screenplay.writer}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Script Page Display */}
          <div className="relative bg-white overflow-auto" style={{ height: 'calc(90vh - 180px)' }}>
            <div 
              className="mx-auto my-6 bg-white shadow-2xl"
              style={{ 
                width: '90%',
                maxWidth: '600px',
                minHeight: '700px',
                padding: '60px 50px',
                fontFamily: 'Courier New, Courier, monospace',
                fontSize: '12px',
                lineHeight: '1.5',
                whiteSpace: 'pre-wrap',
                color: '#000'
              }}
            >
              {pages[currentPage - 1]?.content}
            </div>
            
            {/* Page Number */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-slate-400" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Page {currentPage} of {totalPages}
            </div>

            {/* Watermark */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-black/5 rotate-[-30deg] pointer-events-none select-none"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              SAMPLE PREVIEW
            </div>
          </div>

          {/* Footer - Navigation & Actions */}
          <div className="flex items-center justify-between p-4 border-t border-[#C9A961]/20 bg-[#0a0a0b]">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <div className="flex items-center gap-1">
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                      currentPage === page 
                        ? 'bg-[#C9A961] text-black' 
                        : 'bg-white/5 text-slate-400 hover:bg-white/10'
                    }`}
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Want to read more?
              </span>
              <Button
                onClick={handleRequest}
                className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-5 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 uppercase tracking-wider"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                <Lock className="w-3 h-3" /> Request Full Script
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const ScreenplaysPage = () => {
  const [screenplays, setScreenplays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [featuredScript, setFeaturedScript] = useState(null);
  const [previewScript, setPreviewScript] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  const genres = ["All", "Drama", "Thriller", "Comedy", "Sci-Fi", "Action", "Horror", "Romance", "Mystery"];
  const formats = ["All", "Feature Film", "TV Pilot", "Short Film", "Limited Series"];
  const statuses = ["All", "Available", "In Talks", "Optioned"];

  useEffect(() => { 
    fetchScreenplays(); 
  }, []);

  const fetchScreenplays = async () => {
    try {
      const res = await axios.get(`${API}/screenplays`);
      setScreenplays(res.data);
      // Set first available script as featured
      const available = res.data.find(s => s.status === "Available");
      setFeaturedScript(available || res.data[0]);
    } catch (error) { 
      console.error("Error:", error); 
    } finally { 
      setLoading(false); 
    }
  };

  const filteredScreenplays = screenplays.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.logline?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.writer?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "All" || s.genre?.includes(selectedGenre);
    const matchesFormat = selectedFormat === "All" || s.format === selectedFormat;
    const matchesStatus = selectedStatus === "All" || s.status === selectedStatus;
    return matchesSearch && matchesGenre && matchesFormat && matchesStatus;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedGenre("All");
    setSelectedFormat("All");
    setSelectedStatus("All");
  };

  const hasActiveFilters = searchQuery || selectedGenre !== "All" || selectedFormat !== "All" || selectedStatus !== "All";

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030303] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-[#C9A961] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303]">
      
      {/* Script Preview Modal */}
      <ScriptPreviewModal 
        screenplay={previewScript}
        isOpen={!!previewScript}
        onClose={() => setPreviewScript(null)}
        user={user}
        navigate={navigate}
      />
      
      {/* Hero Section - Featured Script Spotlight */}
      <section className="relative pt-8 pb-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 
                className="text-4xl md:text-5xl text-white mb-2"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
              >
                Screenplay Marketplace
              </h1>
              <p className="text-slate-400" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Discover acquisition-ready scripts from emerging writers
              </p>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <div className="text-center">
                <p className="text-2xl text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>{screenplays.length}</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Scripts</p>
              </div>
              <div className="w-px h-10 bg-[#C9A961]/20" />
              <div className="text-center">
                <p className="text-2xl text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>120+</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Writers</p>
              </div>
              <div className="w-px h-10 bg-[#C9A961]/20" />
              <div className="text-center">
                <p className="text-2xl text-[#C9A961]" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>45</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Acquired</p>
              </div>
            </div>
          </div>

          {/* Featured Script Card */}
          {featuredScript && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1a1c] to-[#0a0a0b] border border-[#C9A961]/20"
            >
              <div className="absolute top-4 left-4 z-10">
                <span 
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#C9A961] text-black text-xs font-bold uppercase tracking-wider rounded-full"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  <Star className="w-3 h-3" /> Featured Script
                </span>
              </div>
              
              <div className="grid lg:grid-cols-5 gap-0">
                {/* Left - Visual */}
                <div className="lg:col-span-2 relative h-64 lg:h-auto bg-gradient-to-br from-[#C9A961]/20 to-transparent flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-32 mx-auto mb-4 bg-[#0a0a0b] rounded-lg border-2 border-[#C9A961]/40 flex flex-col items-center justify-center shadow-2xl">
                      <FileText className="w-10 h-10 text-[#C9A961] mb-2" />
                      <div className="w-12 h-0.5 bg-[#C9A961]/40 mb-1" />
                      <div className="w-10 h-0.5 bg-[#C9A961]/20" />
                    </div>
                    <p className="text-[#C9A961] text-sm uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {featuredScript.format}
                    </p>
                  </div>
                </div>
                
                {/* Right - Content */}
                <div className="lg:col-span-3 p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[#C9A961] text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {featuredScript.genre}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-600" />
                    <span className="text-slate-500 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      {featuredScript.page_count || featuredScript.pages} pages
                    </span>
                  </div>
                  
                  <h2 
                    className="text-3xl md:text-4xl text-white mb-4"
                    style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
                  >
                    {featuredScript.title}
                  </h2>
                  
                  <p className="text-slate-300 text-lg leading-relaxed mb-6 line-clamp-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {featuredScript.logline}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-[#C9A961]" />
                      <span className="text-white text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {featuredScript.budget_range} Budget
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#C9A961]" />
                      <span className="text-white text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        By {featuredScript.writer_name || featuredScript.writer}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Button 
                      className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-6 py-5 rounded-lg font-semibold text-sm flex items-center gap-2 uppercase tracking-wider"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      onClick={() => {
                        if (!user) {
                          toast.error("Please sign in to request access");
                          navigate("/auth");
                          return;
                        }
                        toast.success("Access request sent!");
                      }}
                    >
                      <Lock className="w-4 h-4" /> Request Access
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-[#C9A961]/30 text-[#C9A961] hover:bg-[#C9A961]/10 px-6 py-5 rounded-lg font-semibold text-sm flex items-center gap-2 uppercase tracking-wider"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      onClick={() => setPreviewScript(featuredScript)}
                    >
                      <Eye className="w-4 h-4" /> Preview Sample
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="sticky top-16 z-30 bg-[#030303]/95 backdrop-blur-md border-y border-[#C9A961]/10 py-4 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
            
            {/* Search Input */}
            <div className="relative flex-grow max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scripts, writers, or keywords..."
                className="w-full bg-[#0F0F11] border border-[#C9A961]/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#C9A961]/50 transition-colors"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              />
            </div>
            
            {/* Filters */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <select 
                  value={selectedGenre} 
                  onChange={(e) => setSelectedGenre(e.target.value)} 
                  className="appearance-none bg-[#0F0F11] border border-[#C9A961]/20 rounded-lg px-4 py-3 pr-10 text-white text-sm cursor-pointer focus:outline-none focus:border-[#C9A961]/50"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {genres.map(g => <option key={g} value={g} className="bg-[#111]">{g === "All" ? "All Genres" : g}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
              
              <div className="relative">
                <select 
                  value={selectedFormat} 
                  onChange={(e) => setSelectedFormat(e.target.value)} 
                  className="appearance-none bg-[#0F0F11] border border-[#C9A961]/20 rounded-lg px-4 py-3 pr-10 text-white text-sm cursor-pointer focus:outline-none focus:border-[#C9A961]/50"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {formats.map(f => <option key={f} value={f} className="bg-[#111]">{f === "All" ? "All Formats" : f}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
              
              <div className="relative">
                <select 
                  value={selectedStatus} 
                  onChange={(e) => setSelectedStatus(e.target.value)} 
                  className="appearance-none bg-[#0F0F11] border border-[#C9A961]/20 rounded-lg px-4 py-3 pr-10 text-white text-sm cursor-pointer focus:outline-none focus:border-[#C9A961]/50"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {statuses.map(s => <option key={s} value={s} className="bg-[#111]">{s === "All" ? "All Status" : s}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>

              {hasActiveFilters && (
                <button 
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-3 text-[#C9A961] hover:text-white transition-colors text-sm"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  <X className="w-4 h-4" /> Clear
                </button>
              )}
              
              {/* View Toggle */}
              <div className="hidden md:flex items-center gap-1 ml-auto bg-[#0F0F11] border border-[#C9A961]/20 rounded-lg p-1">
                <button 
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-[#C9A961] text-black" : "text-slate-400 hover:text-white"}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-[#C9A961] text-black" : "text-slate-400 hover:text-white"}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scripts Grid */}
      <section className="py-12 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-slate-400" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Showing <span className="text-white font-medium">{filteredScreenplays.length}</span> scripts
              {hasActiveFilters && " matching your filters"}
            </p>
          </div>

          {/* Scripts */}
          {filteredScreenplays.length > 0 ? (
            <motion.div 
              layout
              className={viewMode === "grid" 
                ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
                : "flex flex-col gap-4"
              }
            >
              <AnimatePresence>
                {filteredScreenplays.map((screenplay, index) => (
                  <motion.div
                    key={screenplay.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {viewMode === "grid" ? (
                      <ScriptCard 
                        screenplay={screenplay} 
                        user={user} 
                        navigate={navigate}
                        onPreview={() => setPreviewScript(screenplay)}
                      />
                    ) : (
                      <ScriptListItem 
                        screenplay={screenplay} 
                        user={user} 
                        navigate={navigate}
                        onPreview={() => setPreviewScript(screenplay)}
                      />
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <BookOpen className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 text-lg mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
                No scripts found matching your criteria
              </p>
              <Button 
                onClick={clearFilters}
                variant="outline"
                className="border-[#C9A961]/30 text-[#C9A961] hover:bg-[#C9A961]/10"
              >
                Clear Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Writer CTA */}
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-gradient-to-b from-transparent to-[#0a0a0b]">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#C9A961]/20 to-[#C9A961]/5" />
            <div className="relative p-8 md:p-12 text-center">
              <Award className="w-12 h-12 text-[#C9A961] mx-auto mb-4" />
              <h2 
                className="text-3xl md:text-4xl text-white mb-4"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
              >
                Are You a Screenwriter?
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Submit your screenplay to our marketplace and connect with producers actively seeking fresh stories.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/auth?mode=register">
                  <Button 
                    className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-5 rounded-lg font-semibold flex items-center gap-2 uppercase tracking-wider"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Submit Your Script <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button 
                    variant="outline"
                    className="border-[#C9A961]/30 text-[#C9A961] hover:bg-[#C9A961]/10 px-8 py-5 rounded-lg font-semibold uppercase tracking-wider"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Grid Card Component
const ScriptCard = ({ screenplay, user, navigate, onPreview }) => {
  const [isHovered, setIsHovered] = useState(false);
  const writerName = screenplay.writer_name || screenplay.writer || "Unknown";
  const pageCount = screenplay.page_count || screenplay.pages || "N/A";

  const handleRequest = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error("Please sign in to request access");
      navigate("/auth");
      return;
    }
    toast.success("Access request sent to " + writerName);
  };

  const statusColors = {
    "Available": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "In Talks": "bg-amber-500/20 text-amber-400 border-amber-500/30",
    "Optioned": "bg-purple-500/20 text-purple-400 border-purple-500/30"
  };

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      className="group h-full"
    >
      <div className={`h-full bg-[#0F0F11] rounded-xl border transition-all duration-300 overflow-hidden ${
        isHovered ? "border-[#C9A961]/50 shadow-lg shadow-[#C9A961]/10" : "border-[#C9A961]/10"
      }`}>
        
        {/* Card Header */}
        <div className="p-5 pb-4">
          <div className="flex items-start justify-between mb-3">
            <span className="text-[#C9A961] text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {screenplay.genre}
            </span>
            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[screenplay.status] || statusColors["Available"]}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {screenplay.status}
            </span>
          </div>
          
          <h3 
            className="text-xl text-white mb-2 group-hover:text-[#C9A961] transition-colors line-clamp-1 cursor-pointer"
            style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
            onClick={onPreview}
          >
            {screenplay.title}
          </h3>
          
          <p className="text-slate-400 text-sm leading-relaxed line-clamp-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {screenplay.logline}
          </p>
        </div>

        {/* Preview Button */}
        <div className="px-5 pb-3">
          <button
            onClick={onPreview}
            className="w-full py-2.5 bg-[#C9A961]/5 hover:bg-[#C9A961]/15 border border-[#C9A961]/20 hover:border-[#C9A961]/40 rounded-lg text-[#C9A961] text-xs font-semibold transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <Eye className="w-3.5 h-3.5" /> Preview Sample
          </button>
        </div>

        {/* Meta Info */}
        <div className="px-5 py-3 bg-black/20 border-t border-[#C9A961]/10">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <span className="text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {screenplay.format}
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {pageCount} pg
              </span>
            </div>
            <span className="text-[#C9A961] font-medium" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {screenplay.budget_range}
            </span>
          </div>
        </div>

        {/* Writer & Action */}
        <div className="px-5 py-4 border-t border-[#C9A961]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9A961] to-[#8B6914] flex items-center justify-center text-black font-bold text-sm" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              {writerName.charAt(0)}
            </div>
            <div>
              <p className="text-white text-sm font-medium" style={{ fontFamily: 'Outfit, sans-serif' }}>{writerName}</p>
              <p className="text-slate-600 text-xs" style={{ fontFamily: 'Outfit, sans-serif' }}>Writer</p>
            </div>
          </div>
          <button
            onClick={handleRequest}
            className="px-4 py-2 bg-[#C9A961]/10 hover:bg-[#C9A961] text-[#C9A961] hover:text-black rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 uppercase tracking-wider border border-[#C9A961]/30 hover:border-[#C9A961]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <Lock className="w-3 h-3" /> Request
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// List Item Component
const ScriptListItem = ({ screenplay, user, navigate, onPreview }) => {
  const writerName = screenplay.writer_name || screenplay.writer || "Unknown";
  const pageCount = screenplay.page_count || screenplay.pages || "N/A";

  const handleRequest = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error("Please sign in to request access");
      navigate("/auth");
      return;
    }
    toast.success("Access request sent to " + writerName);
  };

  const statusColors = {
    "Available": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    "In Talks": "bg-amber-500/20 text-amber-400 border-amber-500/30",
    "Optioned": "bg-purple-500/20 text-purple-400 border-purple-500/30"
  };

  return (
    <motion.div 
      whileHover={{ x: 4 }}
      className="group bg-[#0F0F11] rounded-xl border border-[#C9A961]/10 hover:border-[#C9A961]/30 transition-all overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-4 p-5">
        
        {/* Left - Title & Genre */}
        <div className="flex-grow min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[#C9A961] text-xs font-semibold uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {screenplay.genre}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusColors[screenplay.status] || statusColors["Available"]}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {screenplay.status}
            </span>
          </div>
          <h3 
            className="text-lg text-white group-hover:text-[#C9A961] transition-colors truncate cursor-pointer"
            style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
            onClick={onPreview}
          >
            {screenplay.title}
          </h3>
          <p className="text-slate-500 text-sm truncate" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {screenplay.logline}
          </p>
        </div>

        {/* Middle - Meta */}
        <div className="flex items-center gap-6 text-sm">
          <div className="text-center">
            <p className="text-slate-600 text-xs mb-0.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Format</p>
            <p className="text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>{screenplay.format}</p>
          </div>
          <div className="text-center">
            <p className="text-slate-600 text-xs mb-0.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Pages</p>
            <p className="text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>{pageCount}</p>
          </div>
          <div className="text-center">
            <p className="text-slate-600 text-xs mb-0.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Budget</p>
            <p className="text-[#C9A961]" style={{ fontFamily: 'Outfit, sans-serif' }}>{screenplay.budget_range}</p>
          </div>
        </div>

        {/* Right - Writer & Actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C9A961] to-[#8B6914] flex items-center justify-center text-black font-bold text-sm" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              {writerName.charAt(0)}
            </div>
            <p className="text-white text-sm font-medium hidden lg:block" style={{ fontFamily: 'Outfit, sans-serif' }}>{writerName}</p>
          </div>
          <button
            onClick={onPreview}
            className="px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 uppercase tracking-wider"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <Eye className="w-3 h-3" /> Preview
          </button>
          <button
            onClick={handleRequest}
            className="px-4 py-2 bg-[#C9A961] hover:bg-[#D4B872] text-black rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 uppercase tracking-wider"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            <Lock className="w-3 h-3" /> Request
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ScreenplaysPage;
