import { useEffect, useState, createContext, useContext } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import { Toaster } from "@/components/ui/sonner";

// Pages
import Header from "@/components/Header";
import FilmsPage from "@/pages/FilmsPage";
import TrailersPage from "@/pages/TrailersPage";
import ScreenplaysPage from "@/pages/ScreenplaysPage";
import FilmDetailPage from "@/pages/FilmDetailPage";
import TrailerDetailPage from "@/pages/TrailerDetailPage";
import ScreenplayDetailPage from "@/pages/ScreenplayDetailPage";
import AuthPage from "@/pages/AuthPage";
import ProfilePage from "@/pages/ProfilePage";
import SearchPage from "@/pages/SearchPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import TermsPage from "@/pages/TermsPage";
import PrivacyPage from "@/pages/PrivacyPage";
import SplashPage from "@/pages/SplashPage";
import Footer from "@/components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

// Auth Context
export const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const response = await axios.get(`${API}/auth/me`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(response.data);
        } catch (error) {
          console.error("Auth error:", error);
          localStorage.removeItem("token");
          setToken(null);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (email, password) => {
    const response = await axios.post(`${API}/auth/login`, { email, password });
    const { access_token, user: userData } = response.data;
    localStorage.setItem("token", access_token);
    setToken(access_token);
    setUser(userData);
    return userData;
  };

  const register = async (email, password, name, role = "viewer") => {
    const response = await axios.post(`${API}/auth/register`, { email, password, name, role });
    const { access_token, user: userData } = response.data;
    localStorage.setItem("token", access_token);
    setToken(access_token);
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

function App() {
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    const seedDatabase = async () => {
      try {
        await axios.post(`${API}/seed`);
        setSeeded(true);
      } catch (error) {
        console.log("Seed:", error.response?.data?.message || "Already seeded");
        setSeeded(true);
      }
    };
    seedDatabase();
  }, []);

  if (!seeded) {
    return (
      <div className="min-h-screen bg-[#020204] flex items-center justify-center">
        <div className="text-slate-400 animate-pulse">Loading Block Moon Studio...</div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <div className="App min-h-screen bg-[#020204]">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SplashPage />} />
            <Route path="/films" element={<FilmsPage />} />
            <Route path="/films/:id" element={<><Header /><main className="pt-20"><FilmDetailPage /></main><Footer /></>} />
            <Route path="/trailers" element={<><Header /><main className="pt-20"><TrailersPage /></main><Footer /></>} />
            <Route path="/trailers/:id" element={<><Header /><main className="pt-20"><TrailerDetailPage /></main><Footer /></>} />
            <Route path="/screenplays" element={<><Header /><main className="pt-20"><ScreenplaysPage /></main><Footer /></>} />
            <Route path="/screenplays/:id" element={<><Header /><main className="pt-20"><ScreenplayDetailPage /></main><Footer /></>} />
            <Route path="/auth" element={<><Header /><main className="pt-20"><AuthPage /></main></>} />
            <Route path="/profile" element={<><Header /><main className="pt-20"><ProfilePage /></main><Footer /></>} />
            <Route path="/search" element={<><Header /><main className="pt-20"><SearchPage /></main><Footer /></>} />
            <Route path="/about" element={<><Header /><main className="pt-20"><AboutPage /></main><Footer /></>} />
            <Route path="/contact" element={<><Header /><main className="pt-20"><ContactPage /></main><Footer /></>} />
            <Route path="/terms" element={<><Header /><main className="pt-20"><TermsPage /></main><Footer /></>} />
            <Route path="/privacy" element={<><Header /><main className="pt-20"><PrivacyPage /></main><Footer /></>} />
          </Routes>
          <Toaster position="bottom-right" theme="dark" />
        </BrowserRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
