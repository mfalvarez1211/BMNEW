import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, Menu, X, Zap, ChevronRight } from "lucide-react";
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
            ? "bg-[#0a0a0a]/98 backdrop-blur-2xl border-b border-white/5 py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-5 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/films"
              data-testid="logo-link"
              className="flex items-center gap-3 group"
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-lg shadow-rose-500/25">
                  <Zap className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-xl tracking-tight text-white">
                  Block Moon
                </span>
              </div>
            </Link>

            {/* Center Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  data-testid={`nav-${item.name.toLowerCase()}`}
                  className={`relative px-5 py-2.5 text-sm font-medium transition-all rounded-lg group ${
                    isActive(item.path)
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white/10 rounded-lg -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                data-testid="search-button"
                onClick={() => setSearchOpen(true)}
                className="text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"
              >
                <Search className="w-5 h-5" />
              </Button>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      data-testid="account-button"
                      className="flex items-center gap-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg px-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="hidden lg:block text-sm font-medium">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 bg-[#111]/98 backdrop-blur-2xl border-white/10 rounded-xl p-1"
                  >
                    <div className="px-3 py-3 border-b border-white/5">
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                    <DropdownMenuItem
                      data-testid="profile-menu-item"
                      onClick={() => navigate("/profile")}
                      className="cursor-pointer text-slate-300 hover:text-white focus:text-white focus:bg-white/5 rounded-lg my-1"
                    >
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      data-testid="watchlist-menu-item"
                      onClick={() => navigate("/profile?tab=watchlist")}
                      className="cursor-pointer text-slate-300 hover:text-white focus:text-white focus:bg-white/5 rounded-lg my-1"
                    >
                      My Watchlist
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/5" />
                    <DropdownMenuItem
                      data-testid="logout-menu-item"
                      onClick={logout}
                      className="cursor-pointer text-rose-400 hover:text-rose-300 focus:text-rose-300 focus:bg-rose-500/10 rounded-lg my-1"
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
                      className="text-slate-300 hover:text-white hover:bg-white/10 rounded-lg px-4 hidden sm:flex text-sm font-medium"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/auth?mode=register">
                    <Button
                      data-testid="header-trial-btn"
                      className="relative bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white hover:opacity-90 rounded-lg px-5 py-2.5 font-semibold text-sm shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transition-all group overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center gap-1.5">
                        Start Free Trial
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-rose-400 via-pink-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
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
                className="md:hidden text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"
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
              className="md:hidden bg-[#0a0a0a]/98 backdrop-blur-2xl border-t border-white/5 mt-3"
            >
              <nav className="px-5 py-5 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-xl transition-all ${
                      isActive(item.path)
                        ? "text-white bg-white/10"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                {!user && (
                  <div className="pt-4 border-t border-white/5 mt-4 space-y-2">
                    <Link
                      to="/auth"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-slate-400 rounded-xl hover:bg-white/5"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/auth?mode=register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-base font-semibold text-white bg-gradient-to-r from-rose-500 to-purple-600 rounded-xl text-center"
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
            className="fixed inset-0 z-[100] bg-[#020204]/98 backdrop-blur-2xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              className="max-w-2xl mx-auto pt-32 px-5"
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-rose-400" />
                  <input
                    type="text"
                    data-testid="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search films, trailers, screenplays..."
                    autoFocus
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-5 py-5 text-lg text-white placeholder-slate-500 focus:outline-none focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/20 transition-all"
                  />
                </div>
              </form>
              <p className="text-center text-slate-600 mt-5 text-sm">
                Press <kbd className="px-2 py-1 bg-white/5 rounded-md text-slate-500 text-xs">Enter</kbd> to search
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
