import { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, User, Zap, ArrowRight, Check, Play } from "lucide-react";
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
    if (user) navigate("/films");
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
        toast.success("Welcome back!");
      } else {
        if (!formData.name.trim()) {
          toast.error("Please enter your name");
          setLoading(false);
          return;
        }
        await register(formData.email, formData.password, formData.name, formData.role);
        toast.success("Welcome to Block Moon!");
      }
      navigate("/films");
    } catch (error) {
      toast.error(error.response?.data?.detail || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    "Unlimited access to 500+ premium films",
    "Exclusive trailers and behind-the-scenes",
    "Access to screenplay marketplace",
    "Watch on any device, anytime"
  ];

  return (
    <div data-testid="auth-page" className="min-h-screen bg-[#030303] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Benefits (Desktop) */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12">
          <div className="max-w-md">
            <Link to="/films" className="flex items-center gap-3 mb-12">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-rose-500/25">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-2xl text-white">Block Moon</span>
            </Link>
            
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              {mode === "register" 
                ? "Start Your Free Trial Today" 
                : "Welcome Back to Block Moon"}
            </h2>
            <p className="text-lg text-slate-400 mb-10">
              {mode === "register"
                ? "Join thousands of film enthusiasts and industry professionals."
                : "Pick up right where you left off."}
            </p>

            {mode === "register" && (
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-slate-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            )}

            {mode === "login" && (
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-20 rounded-lg bg-gradient-to-br from-rose-500/20 to-purple-600/20 flex items-center justify-center">
                    <Play className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Continue Watching</p>
                    <p className="text-sm text-slate-500">Your watchlist is waiting</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            {/* Mobile Logo */}
            <Link to="/films" className="flex items-center justify-center gap-3 mb-8 lg:hidden">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Block Moon</span>
            </Link>

            <div className="bg-[#0a0a0a]/80 backdrop-blur-2xl rounded-3xl p-8 border border-white/5">
              <div className="text-center mb-8">
                <h1 className="text-2xl text-white mb-2" style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}>
                  {mode === "login" ? "Sign In" : "Create Account"}
                </h1>
                <p className="text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {mode === "login" 
                    ? "Enter your credentials to continue" 
                    : "Start your 14-day free trial"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === "register" && (
                  <div>
                    <Label className="text-slate-400 text-sm">Full Name</Label>
                    <div className="relative mt-2">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                      <Input
                        data-testid="name-input"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Your name"
                        className="pl-12 py-6 bg-white/5 border-white/10 text-white rounded-xl focus:border-rose-500/50 focus:ring-rose-500/20 placeholder-slate-600"
                        required
                      />
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-slate-400 text-sm">Email</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
                    <Input
                      data-testid="email-input"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="pl-12 py-6 bg-white/5 border-white/10 text-white rounded-xl focus:border-rose-500/50 focus:ring-rose-500/20 placeholder-slate-600"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-slate-400 text-sm">Password</Label>
                  <div className="relative mt-2">
                    <Input
                      data-testid="password-input"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                      placeholder="••••••••"
                      className="pl-4 pr-12 py-6 bg-white/5 border-white/10 text-white rounded-xl focus:border-rose-500/50 focus:ring-rose-500/20 placeholder-slate-600"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {mode === "register" && (
                  <div>
                    <Label className="text-slate-400 text-sm">I am a...</Label>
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
                      <SelectContent className="bg-[#111] border-white/10 rounded-xl">
                        <SelectItem value="viewer">Film Enthusiast</SelectItem>
                        <SelectItem value="writer">Writer / Creator</SelectItem>
                        <SelectItem value="producer">Producer / Industry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <Button
                  type="submit"
                  data-testid="auth-submit-btn"
                  disabled={loading}
                  className="w-full py-6 bg-[#C9A961] text-black hover:bg-[#D4B872] rounded-xl font-semibold text-base flex items-center justify-center gap-2 shadow-lg shadow-[#C9A961]/25 transition-all uppercase tracking-wider"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {loading ? (
                    "Please wait..."
                  ) : (
                    <>
                      {mode === "login" ? "Sign In" : "Start Free Trial"}
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-slate-500 text-sm">
                  {mode === "login" ? "New to Block Moon? " : "Already have an account? "}
                  <button
                    type="button"
                    data-testid="toggle-auth-mode"
                    onClick={() => setMode(mode === "login" ? "register" : "login")}
                    className="text-rose-400 hover:text-rose-300 font-medium"
                  >
                    {mode === "login" ? "Start free trial" : "Sign in"}
                  </button>
                </p>
              </div>

              {mode === "register" && (
                <p className="mt-6 text-center text-xs text-slate-600">
                  By creating an account, you agree to our Terms of Service and Privacy Policy
                </p>
              )}
            </div>

            {mode === "register" && (
              <div className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-600">
                <span>No credit card required</span>
                <span>•</span>
                <span>Cancel anytime</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
