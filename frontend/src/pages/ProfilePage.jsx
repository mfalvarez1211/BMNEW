import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { User, Film, FileText, Settings, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";
import { API, useAuth } from "@/App";
import FilmCard from "@/components/FilmCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const ProfilePage = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "profile");
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    fetchWatchlist();
  }, [user, token]);

  const fetchWatchlist = async () => {
    try {
      const response = await axios.get(`${API}/watchlist`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setWatchlist(response.data);
    } catch (error) {
      console.error("Error fetching watchlist:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Signed out successfully");
    navigate("/films");
  };

  if (!user) {
    return null;
  }

  return (
    <div data-testid="profile-page" className="min-h-screen bg-[#020204] pt-24 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold text-white">{user.name}</h1>
                <p className="text-slate-400">{user.email}</p>
                <span className="text-xs text-slate-500 uppercase tracking-wider">
                  {user.role}
                </span>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="bg-white/5 border border-white/10 p-1">
              <TabsTrigger
                value="profile"
                data-testid="tab-profile"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
              >
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger
                value="watchlist"
                data-testid="tab-watchlist"
                className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
              >
                <Film className="w-4 h-4 mr-2" />
                Watchlist
              </TabsTrigger>
              {user.role === "writer" && (
                <TabsTrigger
                  value="submissions"
                  data-testid="tab-submissions"
                  className="data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  My Submissions
                </TabsTrigger>
              )}
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="mt-8">
              <div className="bg-white/5 rounded-xl p-6 border border-white/5">
                <h2 className="text-lg font-semibold text-slate-200 mb-6">Account Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm text-slate-500 uppercase tracking-wider">Name</label>
                    <p className="text-slate-200 mt-1">{user.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-slate-500 uppercase tracking-wider">Email</label>
                    <p className="text-slate-200 mt-1">{user.email}</p>
                  </div>
                  <div>
                    <label className="text-sm text-slate-500 uppercase tracking-wider">Account Type</label>
                    <p className="text-slate-200 mt-1 capitalize">{user.role}</p>
                  </div>
                  <div>
                    <label className="text-sm text-slate-500 uppercase tracking-wider">Member Since</label>
                    <p className="text-slate-200 mt-1">
                      {new Date(user.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      })}
                    </p>
                  </div>
                </div>

                {user.role === "viewer" && (
                  <div className="mt-8 p-4 bg-accent-highlight/10 rounded-lg border border-accent-highlight/20">
                    <h3 className="text-accent-highlight font-medium mb-2">
                      Upgrade to Writer or Producer
                    </h3>
                    <p className="text-slate-400 text-sm">
                      Want to submit screenplays or access the acquisition marketplace? 
                      Contact us to upgrade your account.
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Watchlist Tab */}
            <TabsContent value="watchlist" className="mt-8">
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="aspect-[2/3] bg-background-surface skeleton rounded-lg" />
                  ))}
                </div>
              ) : watchlist.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {watchlist.map((film) => (
                    <FilmCard
                      key={film.id}
                      film={film}
                      inWatchlist={true}
                      onWatchlistChange={fetchWatchlist}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Film className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-slate-400 mb-2">Your watchlist is empty</h3>
                  <p className="text-slate-500 mb-6">Start adding films you want to watch later</p>
                  <Button
                    onClick={() => navigate("/films")}
                    className="btn-secondary"
                  >
                    Browse Films
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Submissions Tab (for writers) */}
            {user.role === "writer" && (
              <TabsContent value="submissions" className="mt-8">
                <div className="text-center py-16">
                  <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-slate-400 mb-2">No submissions yet</h3>
                  <p className="text-slate-500 mb-6">Submit your first screenplay to the marketplace</p>
                  <Button
                    onClick={() => navigate("/screenplays")}
                    className="btn-primary"
                  >
                    Submit Screenplay
                  </Button>
                </div>
              </TabsContent>
            )}
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
