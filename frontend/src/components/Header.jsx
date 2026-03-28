import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, Menu, X, ChevronRight } from "lucide-react";
import { useAuth } from "@/App";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Logo URL
const LOGO_URL = "https://customer-assets.emergentagent.com/job_f76df559-b1c1-4d2d-a245-384b0be5cf2a/artifacts/l39ivz8k_MAIN%20LOGO_3%40300x.png";

// Gold color from logo palette
const GOLD_COLOR = "#C9A961";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Films", path: "/films" },
    { name: "Trailers", path: "/trailers" },
    { name: "Screenplays", path: "/screenplays" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <>
      <header
        data-testid="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#020204]/98 backdrop-blur-xl border-b border-[#C9A961]/10"
            : "bg-[#020204]"
        }`}
      >
        <div className="max-w-[2000px] mx-auto px-8 md:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/films"
            data-testid="logo-link"
            className="flex items-center gap-3 group"
          >
            <img 
              src={LOGO_URL} 
              alt="Block Moon Studio" 
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                data-testid={`nav-${item.name.toLowerCase()}`}
                className={`px-6 py-2.5 text-base font-semibold uppercase tracking-[0.15em] transition-all duration-300 rounded-lg border ${
                  isActive(item.path)
                    ? "text-[#C9A961] bg-[#C9A961]/15 border-[#C9A961]/30"
                    : "text-white/90 hover:text-[#C9A961] hover:bg-[#C9A961]/10 border-transparent hover:border-[#C9A961]/20"
                }`}
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.15em' }}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <Button
              variant="ghost"
              size="icon"
              data-testid="search-button"
              onClick={() => setSearchOpen(true)}
              className="text-slate-400 hover:text-[#C9A961] hover:bg-[#C9A961]/10 rounded-lg"
            >
              <Search className="w-5 h-5" />
            </Button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    data-testid="account-button"
                    className="flex items-center gap-2 text-slate-300 hover:text-[#C9A961] hover:bg-[#C9A961]/10 rounded-lg px-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#C9A961]/20 flex items-center justify-center text-[#C9A961] font-semibold text-sm border border-[#C9A961]/30" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden lg:block text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 bg-[#0a0a0a]/98 backdrop-blur-xl border-[#C9A961]/20 rounded-xl"
                >
                  <div className="px-3 py-3 border-b border-[#C9A961]/10">
                    <p className="text-sm font-medium text-[#C9A961]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{user.name}</p>
                    <p className="text-xs text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>{user.email}</p>
                  </div>
                  <DropdownMenuItem
                    data-testid="profile-menu-item"
                    onClick={() => navigate("/profile")}
                    className="cursor-pointer text-slate-300 hover:text-[#C9A961] focus:text-[#C9A961] focus:bg-[#C9A961]/5 rounded-lg m-1"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    data-testid="watchlist-menu-item"
                    onClick={() => navigate("/profile?tab=watchlist")}
                    className="cursor-pointer text-slate-300 hover:text-[#C9A961] focus:text-[#C9A961] focus:bg-[#C9A961]/5 rounded-lg m-1"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    My Watchlist
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-[#C9A961]/10" />
                  <DropdownMenuItem
                    data-testid="logout-menu-item"
                    onClick={logout}
                    className="cursor-pointer text-red-400 hover:text-red-300 focus:text-red-300 focus:bg-red-500/10 rounded-lg m-1"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth">
                  <Button
                    data-testid="header-signin-btn"
                    variant="ghost"
                    className="text-slate-400 hover:text-[#C9A961] hover:bg-[#C9A961]/10 rounded-lg px-4 hidden sm:flex text-sm uppercase tracking-wider"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Sign In
                  </Button>
                </Link>
                <Link to="/auth?mode=register">
                  <Button
                    data-testid="header-trial-btn"
                    className="bg-[#C9A961] text-black hover:bg-[#D4B872] rounded-lg px-5 py-2 font-semibold text-sm uppercase tracking-wider flex items-center gap-1.5"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Start Free Trial
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <Button
              variant="ghost"
              size="icon"
              data-testid="mobile-menu-button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-400 hover:text-[#C9A961] hover:bg-[#C9A961]/10 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0a0a0a] border-t border-[#C9A961]/10"
            >
              <nav className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-5 py-4 text-lg font-semibold rounded-lg uppercase tracking-[0.15em] border ${
                      isActive(item.path)
                        ? "text-[#C9A961] bg-[#C9A961]/15 border-[#C9A961]/30"
                        : "text-white/90 hover:text-[#C9A961] hover:bg-[#C9A961]/10 border-transparent"
                    }`}
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {item.name}
                  </Link>
                ))}

                {!user && (
                  <div className="pt-3 border-t border-[#C9A961]/10 mt-3 space-y-2">
                    <Link
                      to="/auth"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-slate-400 hover:text-[#C9A961] rounded-lg uppercase tracking-wider"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/auth?mode=register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 bg-[#C9A961] text-black font-semibold rounded-lg text-center uppercase tracking-wider"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      Start Free Trial
                    </Link>
                  </div>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#020204]/98 backdrop-blur-xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto pt-32 px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C9A961]/50" />
                  <input
                    type="text"
                    data-testid="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search films, trailers, screenplays..."
                    autoFocus
                    className="w-full bg-[#111] border border-[#C9A961]/20 rounded-xl pl-14 pr-5 py-4 text-lg text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A961]/50 transition-colors"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  />
                </div>
              </form>
              <p className="text-center text-slate-600 mt-4 text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Press Enter to search
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
