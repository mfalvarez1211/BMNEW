import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, User, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/App";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(searchParams.get("mode") === "register" ? "register" : "login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    role: "viewer"
  });
  
  const { login, register, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate("/films");
    }
  }, [user, navigate]);

  useEffect(() => {
    setMode(searchParams.get("mode") === "register" ? "register" : "login");
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "login") {
        await login(formData.email, formData.password);
        toast.success("Welcome back to Block Moon!");
      } else {
        if (!formData.name.trim()) {
          toast.error("Please enter your name");
          setLoading(false);
          return;
        }
        await register(formData.email, formData.password, formData.name, formData.role);
        toast.success("Welcome to Block Moon Studio!");
      }
      navigate("/films");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="auth-page" className="min-h-screen bg-[#020204] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Grain Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link to="/films" className="flex items-center justify-center gap-3 mb-10">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Sparkles className="w-6 h-6 text-[#020204]" />
              </div>
              <div className="absolute inset-0 rounded-full bg-amber-400/30 blur-lg" />
            </div>
            <div>
              <span className="font-heading text-2xl font-bold tracking-wide bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                BLOCK MOON
              </span>
              <span className="block text-[10px] tracking-[0.3em] text-slate-500 uppercase -mt-1">
                Studio
              </span>
            </div>
          </Link>

          <div className="bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/10 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="font-heading text-3xl font-bold text-white mb-2">
                {mode === "login" ? "Welcome Back" : "Join the Studio"}
              </h1>
              <p className="text-slate-400">
                {mode === "login"
                  ? "Sign in to continue your journey"
                  : "Create your account to get started"}
              </p>
            </div>

            {/* Mode Toggle */}
            <div className="flex bg-white/5 rounded-full p-1 mb-8">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all ${
                  mode === "login"
                    ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-[#020204]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode("register")}
                className={`flex-1 py-2.5 text-sm font-medium rounded-full transition-all ${
                  mode === "register"
                    ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-[#020204]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === "register" && (
                <div>
                  <Label className="text-slate-300 text-sm">Full Name</Label>
                  <div className="relative mt-2">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <Input
                      data-testid="name-input"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Your full name"
                      className="pl-12 py-6 bg-white/5 border-white/10 text-slate-100 rounded-xl focus:border-amber-400/50 focus:ring-amber-400/20"
                      required
                    />
                  </div>
                </div>
              )}

              <div>
                <Label className="text-slate-300 text-sm">Email Address</Label>
                <div className="relative mt-2">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <Input
                    data-testid="email-input"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="pl-12 py-6 bg-white/5 border-white/10 text-slate-100 rounded-xl focus:border-amber-400/50 focus:ring-amber-400/20"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="text-slate-300 text-sm">Password</Label>
                <div className="relative mt-2">
                  <Input
                    data-testid="password-input"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="••••••••"
                    className="pl-4 pr-12 py-6 bg-white/5 border-white/10 text-slate-100 rounded-xl focus:border-amber-400/50 focus:ring-amber-400/20"
                    required
                    minLength={6}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {mode === "register" && (
                <div>
                  <Label className="text-slate-300 text-sm">I am a...</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}
                  >
                    <SelectTrigger
                      data-testid="role-select"
                      className="mt-2 py-6 bg-white/5 border-white/10 text-slate-300 rounded-xl"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0A0C] border-white/10">
                      <SelectItem value="viewer">Film Enthusiast</SelectItem>
                      <SelectItem value="writer">Writer / Creator</SelectItem>
                      <SelectItem value="producer">Producer / Industry</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-slate-500 mt-2">
                    {formData.role === "producer" && "Producer accounts require verification."}
                    {formData.role === "writer" && "Submit your screenplays to the marketplace."}
                    {formData.role === "viewer" && "Discover and stream premium cinema."}
                  </p>
                </div>
              )}

              <Button
                type="submit"
                data-testid="auth-submit-btn"
                disabled={loading}
                className="w-full py-6 bg-gradient-to-r from-amber-400 to-yellow-500 text-[#020204] hover:from-amber-300 hover:to-yellow-400 rounded-xl font-semibold text-base flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all"
              >
                {loading ? (
                  "Please wait..."
                ) : (
                  <>
                    {mode === "login" ? "Sign In" : "Create Account"}
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>

            {/* Toggle Mode Link */}
            <div className="mt-8 text-center">
              <p className="text-slate-500">
                {mode === "login" ? "New to Block Moon? " : "Already have an account? "}
                <button
                  type="button"
                  data-testid="toggle-auth-mode"
                  onClick={() => setMode(mode === "login" ? "register" : "login")}
                  className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
                >
                  {mode === "login" ? "Sign up for free" : "Sign in"}
                </button>
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-slate-600">
            <span>Secure Login</span>
            <span>•</span>
            <span>Free to Join</span>
            <span>•</span>
            <span>Premium Content</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;
