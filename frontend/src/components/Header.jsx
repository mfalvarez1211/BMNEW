import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, Menu, X, Sparkles } from "lucide-react";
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
      setScrolled(window.scrollY > 50);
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#020204]/95 backdrop-blur-xl border-b border-white/5 py-3"
            : "bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5"
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/films"
              data-testid="logo-link"
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-amber-500/20">
                  <Sparkles className="w-5 h-5 text-[#020204]" />
                </div>
                <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-md group-hover:blur-lg transition-all" />
              </div>
              <div className="hidden sm:block">
                <span className="font-heading text-xl font-bold tracking-wide bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                  BLOCK MOON
                </span>
                <span className="block text-[10px] tracking-[0.3em] text-slate-500 uppercase -mt-1">
                  Studio
                </span>
              </div>
            </Link>

            {/* Center Navigation - Desktop */}
            <nav className="hidden md:flex items-center">
              <div className="flex items-center bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    data-testid={`nav-${item.name.toLowerCase()}`}
                    className={`px-6 py-2 text-sm font-medium transition-all rounded-full ${
                      isActive(item.path)
                        ? "text-[#020204] bg-gradient-to-r from-amber-200 to-yellow-300 shadow-lg"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Right Side - Auth & Icons */}
            <div className="flex items-center gap-3">
              {/* Search Button */}
              <Button
                variant="ghost"
                size="icon"
                data-testid="search-button"
                onClick={() => setSearchOpen(true)}
                className="text-slate-400 hover:text-white hover:bg-white/10 rounded-full"
              >
                <Search className="w-5 h-5" />
              </Button>

              {user ? (
                /* Logged In User */
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      data-testid="account-button"
                      className="flex items-center gap-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-full px-4"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center text-[#020204] font-bold text-sm">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="hidden lg:block text-sm">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 bg-[#0A0A0C]/95 backdrop-blur-xl border-white/10"
                  >
                    <div className="px-3 py-2 border-b border-white/10">
                      <p className="text-sm font-medium text-slate-200">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                    <DropdownMenuItem
                      data-testid="profile-menu-item"
                      onClick={() => navigate("/profile")}
                      className="cursor-pointer text-slate-300 hover:text-white focus:text-white focus:bg-white/10"
                    >
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      data-testid="watchlist-menu-item"
                      onClick={() => navigate("/profile?tab=watchlist")}
                      className="cursor-pointer text-slate-300 hover:text-white focus:text-white focus:bg-white/10"
                    >
                      My Watchlist
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/10" />
                    <DropdownMenuItem
                      data-testid="logout-menu-item"
                      onClick={logout}
                      className="cursor-pointer text-red-400 hover:text-red-300 focus:text-red-300 focus:bg-red-500/10"
                    >
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                /* Not Logged In - Prominent Auth Buttons */
                <div className="flex items-center gap-2">
                  <Link to="/auth">
                    <Button
                      data-testid="header-signin-btn"
                      variant="ghost"
                      className="text-slate-300 hover:text-white hover:bg-white/10 rounded-full px-5 hidden sm:flex"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/auth?mode=register">
                    <Button
                      data-testid="header-signup-btn"
                      className="bg-gradient-to-r from-amber-400 to-yellow-500 text-[#020204] hover:from-amber-300 hover:to-yellow-400 rounded-full px-6 font-semibold shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all"
                    >
                      Sign Up Free
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                data-testid="mobile-menu-button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-slate-400 hover:text-white hover:bg-white/10 rounded-full"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0A0A0C]/98 backdrop-blur-xl border-t border-white/5 mt-4"
            >
              <nav className="px-6 py-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-xl transition-all ${
                      isActive(item.path)
                        ? "text-[#020204] bg-gradient-to-r from-amber-300 to-yellow-400"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                {!user && (
                  <div className="pt-4 border-t border-white/10 mt-4 space-y-2">
                    <Link
                      to="/auth"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-slate-300 hover:text-white rounded-xl hover:bg-white/5"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/auth?mode=register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-base font-semibold text-[#020204] bg-gradient-to-r from-amber-400 to-yellow-500 rounded-xl text-center"
                    >
                      Sign Up Free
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
            className="fixed inset-0 z-[100] bg-[#020204]/95 backdrop-blur-xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              className="max-w-3xl mx-auto pt-32 px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-amber-400" />
                  <input
                    type="text"
                    data-testid="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search films, trailers, screenplays..."
                    autoFocus
                    className="w-full bg-white/5 border-2 border-amber-400/30 rounded-2xl pl-16 pr-6 py-5 text-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400/60 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </form>
              <p className="text-center text-slate-600 mt-6 text-sm tracking-wide">
                Press <kbd className="px-2 py-1 bg-white/10 rounded text-slate-400">Enter</kbd> to search or <kbd className="px-2 py-1 bg-white/10 rounded text-slate-400">Esc</kbd> to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
