import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Film, Video, FileText } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API } from "@/App";
import FilmCard from "@/components/FilmCard";
import TrailerCard from "@/components/TrailerCard";
import ScreenplayCard from "@/components/ScreenplayCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState({ films: [], trailers: [], screenplays: [] });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    if (query) {
      fetchResults();
    }
  }, [query]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/search`, { params: { q: query } });
      setResults(response.data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalResults = results.films.length + results.trailers.length + results.screenplays.length;

  if (!query) {
    return (
      <div className="min-h-screen bg-[#020204] pt-24 px-8 flex items-center justify-center">
        <div className="text-center">
          <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h2 className="text-2xl font-heading text-slate-400 mb-2">Start Searching</h2>
          <p className="text-slate-500">Use the search bar to find films, trailers, and screenplays</p>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="search-page" className="min-h-screen bg-[#020204] pt-24 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-heading text-3xl font-bold text-white mb-2">
              Search Results for "{query}"
            </h1>
            <p className="text-slate-400">
              {loading ? "Searching..." : `Found ${totalResults} result${totalResults !== 1 ? 's' : ''}`}
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-[2/3] bg-background-surface skeleton rounded-lg" />
              ))}
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-16">
              <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h2 className="text-2xl font-heading text-slate-400 mb-2">No results found</h2>
              <p className="text-slate-500 mb-6">Try a different search term</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/films" className="text-accent-highlight hover:underline">Browse Films</Link>
                <span className="text-slate-600">•</span>
                <Link to="/trailers" className="text-accent-highlight hover:underline">Browse Trailers</Link>
                <span className="text-slate-600">•</span>
                <Link to="/screenplays" className="text-accent-highlight hover:underline">Browse Screenplays</Link>
              </div>
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="bg-white/5 border border-white/10 p-1 mb-8">
                <TabsTrigger
                  value="all"
                  data-testid="search-tab-all"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  All ({totalResults})
                </TabsTrigger>
                <TabsTrigger
                  value="films"
                  data-testid="search-tab-films"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  <Film className="w-4 h-4 mr-2" />
                  Films ({results.films.length})
                </TabsTrigger>
                <TabsTrigger
                  value="trailers"
                  data-testid="search-tab-trailers"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Trailers ({results.trailers.length})
                </TabsTrigger>
                <TabsTrigger
                  value="screenplays"
                  data-testid="search-tab-screenplays"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Screenplays ({results.screenplays.length})
                </TabsTrigger>
              </TabsList>

              {/* All Results */}
              <TabsContent value="all">
                {results.films.length > 0 && (
                  <div className="mb-12">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <Film className="w-5 h-5" />
                      Films
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {results.films.map((film) => (
                        <FilmCard key={film.id} film={film} />
                      ))}
                    </div>
                  </div>
                )}

                {results.trailers.length > 0 && (
                  <div className="mb-12">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <Video className="w-5 h-5" />
                      Trailers
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {results.trailers.map((trailer) => (
                        <TrailerCard key={trailer.id} trailer={trailer} />
                      ))}
                    </div>
                  </div>
                )}

                {results.screenplays.length > 0 && (
                  <div className="mb-12">
                    <h2 className="text-xl font-semibold text-slate-100 mb-6 flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Screenplays
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {results.screenplays.map((screenplay) => (
                        <ScreenplayCard key={screenplay.id} screenplay={screenplay} />
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Films Only */}
              <TabsContent value="films">
                {results.films.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {results.films.map((film) => (
                      <FilmCard key={film.id} film={film} />
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-8">No films found</p>
                )}
              </TabsContent>

              {/* Trailers Only */}
              <TabsContent value="trailers">
                {results.trailers.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.trailers.map((trailer) => (
                      <TrailerCard key={trailer.id} trailer={trailer} />
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-8">No trailers found</p>
                )}
              </TabsContent>

              {/* Screenplays Only */}
              <TabsContent value="screenplays">
                {results.screenplays.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {results.screenplays.map((screenplay) => (
                      <ScreenplayCard key={screenplay.id} screenplay={screenplay} />
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-8">No screenplays found</p>
                )}
              </TabsContent>
            </Tabs>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SearchPage;
