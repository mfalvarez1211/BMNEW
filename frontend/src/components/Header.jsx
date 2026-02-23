import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, User, Menu, X, Film, ChevronRight, ChevronDown } from "lucide-react";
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

const CATEGORIES = [
  "All Films",
  "Trending Now",
  "New Releases",
  "Award Winners",
  "Sci-Fi",
  "Drama",
  "Action",
  "Thriller",
  "Comedy",
  "Mystery",
  "Romance",
  "Documentary",
  "International",
  "Independent",
  "Festival Picks"
];

const Header = ({ selectedCategory, onCategoryChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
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
  const isFilmsPage = location.pathname === "/films" || location.pathname.startsWith("/films");

  return (
    <>
      <header
        data-testid="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#020204]/98 backdrop-blur-xl border-b border-white/5"
            : "bg-[#020204]"
        }`}
      >
        <div className="max-w-[2000px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/films"
            data-testid="logo-link"
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
              <Film className="w-5 h-5 text-[#020204]" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight hidden sm:block">
              Block Moon
            </span>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                data-testid={`nav-${item.name.toLowerCase()}`}
                className={`px-5 py-2 text-sm font-medium transition-colors rounded-lg ${
                  isActive(item.path)
                    ? "text-white bg-white/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Categories Dropdown - Only show on Films page */}
            {isFilmsPage && onCategoryChange && (
              <DropdownMenu open={categoryOpen} onOpenChange={setCategoryOpen}>
                <DropdownMenuTrigger asChild>
                  <Button
                    data-testid="categories-dropdown"
                    variant="ghost"
                    className="px-5 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-lg flex items-center gap-1.5"
                  >
                    Categories
                    <ChevronDown className={`w-4 h-4 transition-transform ${categoryOpen ? "rotate-180" : ""}`} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-56 bg-[#0a0a0a]/98 backdrop-blur-xl border-white/10 rounded-xl p-2 max-h-[70vh] overflow-y-auto"
                >
                  {CATEGORIES.map((category) => (
                    <DropdownMenuItem
                      key={category}
                      data-testid={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        onCategoryChange(category);
                        setCategoryOpen(false);
                      }}
                      className={`cursor-pointer rounded-lg px-3 py-2.5 text-sm ${
                        selectedCategory === category
                          ? "bg-white/10 text-white"
                          : "text-slate-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {category}
                      {selectedCategory === category && (
                        <ChevronRight className="w-4 h-4 ml-auto" />
                      )}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-2">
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
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white font-semibold text-sm border border-white/10">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden lg:block text-sm">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56 bg-[#0a0a0a]/98 backdrop-blur-xl border-white/10 rounded-xl"
                >
                  <div className="px-3 py-3 border-b border-white/5">
                    <p className="text-sm font-medium text-white">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                  <DropdownMenuItem
                    data-testid="profile-menu-item"
                    onClick={() => navigate("/profile")}
                    className="cursor-pointer text-slate-300 hover:text-white focus:text-white focus:bg-white/5 rounded-lg m-1"
                  >
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    data-testid="watchlist-menu-item"
                    onClick={() => navigate("/profile?tab=watchlist")}
                    className="cursor-pointer text-slate-300 hover:text-white focus:text-white focus:bg-white/5 rounded-lg m-1"
                  >
                    My Watchlist
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/5" />
                  <DropdownMenuItem
                    data-testid="logout-menu-item"
                    onClick={logout}
                    className="cursor-pointer text-red-400 hover:text-red-300 focus:text-red-300 focus:bg-red-500/10 rounded-lg m-1"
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
                    className="text-slate-400 hover:text-white hover:bg-white/10 rounded-lg px-4 hidden sm:flex text-sm"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link to="/auth?mode=register">
                  <Button
                    data-testid="header-trial-btn"
                    className="bg-white text-black hover:bg-slate-100 rounded-lg px-5 py-2 font-semibold text-sm flex items-center gap-1.5"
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
              className="md:hidden text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"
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
              className="md:hidden bg-[#0a0a0a] border-t border-white/5"
            >
              <nav className="px-4 py-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-lg ${
                      isActive(item.path)
                        ? "text-white bg-white/10"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {/* Mobile Categories */}
                {isFilmsPage && onCategoryChange && (
                  <div className="pt-3 border-t border-white/5 mt-3">
                    <p className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Categories</p>
                    <div className="max-h-48 overflow-y-auto">
                      {CATEGORIES.slice(0, 8).map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            onCategoryChange(category);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm rounded-lg ${
                            selectedCategory === category
                              ? "text-white bg-white/10"
                              : "text-slate-400 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!user && (
                  <div className="pt-3 border-t border-white/5 mt-3 space-y-2">
                    <Link
                      to="/auth"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 text-slate-400 hover:text-white rounded-lg"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/auth?mode=register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 bg-white text-black font-semibold rounded-lg text-center"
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
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    type="text"
                    data-testid="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search films, trailers, screenplays..."
                    autoFocus
                    className="w-full bg-[#111] border border-white/10 rounded-xl pl-14 pr-5 py-4 text-lg text-white placeholder-slate-600 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>
              </form>
              <p className="text-center text-slate-600 mt-4 text-sm">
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
