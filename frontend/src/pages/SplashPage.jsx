import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ChevronRight, Monitor, Smartphone, Tablet, Film, Users, Award, Globe, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/App";

const LOGO_URL = "https://customer-assets.emergentagent.com/job_f76df559-b1c1-4d2d-a245-384b0be5cf2a/artifacts/l39ivz8k_MAIN%20LOGO_3%40300x.png";

const HERO_BACKGROUNDS = [
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80",
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80",
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&q=80",
];

const SplashPage = () => {
  const [currentBg, setCurrentBg] = useState(0);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) navigate("/films");
  }, [user, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = (e) => {
    e.preventDefault();
    navigate("/auth?mode=register" + (email ? "&email=" + encodeURIComponent(email) : ""));
  };

  return (
    <div data-testid="splash-page" className="min-h-screen bg-[#020204]">
      <section className="relative min-h-screen flex flex-col">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={currentBg} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5 }} className="absolute inset-0">
              <img src={HERO_BACKGROUNDS[currentBg]} alt="Cinema" className="w-full h-full object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#020204] via-[#020204]/70 to-[#020204]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020204]/80 to-transparent" />
        </div>

        <header className="relative z-20 px-8 md:px-12 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <img src={LOGO_URL} alt="Block Moon Studio" className="h-12 md:h-14" />
            <Link to="/auth"><Button className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-6 py-2 rounded font-semibold">Sign In</Button></Link>
          </div>
        </header>

        <div className="relative z-10 flex-1 flex items-center px-8 md:px-12">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                Where Stories <span className="text-[#C9A961]">Stream</span> and Futures <span className="text-[#C9A961]">Begin</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
                Unlimited access to bold independent cinema, exclusive trailers, and a marketplace connecting screenwriters with Hollywood producers.
              </p>
              <form onSubmit={handleGetStarted} className="flex flex-col sm:flex-row gap-4 max-w-xl">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email to start" className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-[#C9A961]/50 text-lg" />
                <Button type="submit" data-testid="hero-cta-btn" className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-2 whitespace-nowrap">
                  Get Started<ChevronRight className="w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>

        <motion.div className="relative z-10 pb-8 flex justify-center" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"><div className="w-1.5 h-3 bg-[#C9A961] rounded-full" /></div>
        </motion.div>
      </section>

      <section className="py-16 px-8 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{ icon: Film, value: "500+", label: "Premium Films" }, { icon: Users, value: "1M+", label: "Active Viewers" }, { icon: Award, value: "50+", label: "Award Winners" }, { icon: Globe, value: "120+", label: "Countries" }].map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="text-center">
                <stat.icon className="w-8 h-8 text-[#C9A961] mx-auto mb-3" />
                <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Watch on any <span className="text-[#C9A961]">device</span></h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">Stream unlimited films on your phone, tablet, laptop, and TV.</p>
              <div className="flex items-center gap-8">
                {[{ icon: Monitor, label: "TV" }, { icon: Tablet, label: "Tablet" }, { icon: Smartphone, label: "Mobile" }].map((d) => (
                  <div key={d.label} className="text-center"><d.icon className="w-10 h-10 text-[#C9A961] mx-auto mb-2" /><span className="text-sm text-slate-500">{d.label}</span></div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#C9A961]/20">
                <img src="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=80" alt="Watch" className="w-full aspect-video object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020204]/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[#C9A961] flex items-center justify-center"><Play className="w-6 h-6 text-black fill-black" /></div>
                  <div><p className="text-white font-semibold">Now Playing</p><p className="text-slate-400 text-sm">Echoes of the Void</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-2 lg:order-1 grid grid-cols-2 gap-4">
            {[{ title: "Sci-Fi Thriller", author: "Alex Chen", pages: "118" }, { title: "Drama Feature", author: "Maya Roberts", pages: "96" }, { title: "Action Comedy", author: "James Wilson", pages: "112" }, { title: "Mystery", author: "Sarah Kim", pages: "104" }].map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="bg-[#111] border border-[#C9A961]/10 rounded-xl p-4 hover:border-[#C9A961]/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#C9A961]/10 flex items-center justify-center mb-3"><Film className="w-5 h-5 text-[#C9A961]" /></div>
                <h4 className="text-white font-semibold mb-1">{s.title}</h4>
                <p className="text-slate-500 text-sm">by {s.author}</p>
                <p className="text-[#C9A961] text-xs mt-2">{s.pages} pages</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Discover <span className="text-[#C9A961]">Tomorrow's</span> Blockbusters</h2>
            <p className="text-lg text-slate-400 mb-6 leading-relaxed">Our exclusive screenplay marketplace connects emerging writers with top producers.</p>
            <ul className="space-y-3 mb-8">
              {["Curated scripts from emerging talent", "Direct connection to verified producers", "Secure submission & NDA protection"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300"><Check className="w-5 h-5 text-[#C9A961]" />{item}</li>
              ))}
            </ul>
            <Link to="/screenplays"><Button className="bg-transparent border-2 border-[#C9A961] text-[#C9A961] hover:bg-[#C9A961] hover:text-black px-6 py-3 rounded-lg font-semibold transition-all">Explore Screenplays</Button></Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-12">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Choose Your <span className="text-[#C9A961]">Plan</span></h2>
            <p className="text-slate-400">Start with a free trial. Cancel anytime.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {[{ name: "Basic", price: "$8.99", features: ["HD streaming", "Watch on 1 device", "Unlimited films", "Cancel anytime"] }, { name: "Premium", price: "$15.99", popular: true, features: ["4K + HDR streaming", "Watch on 4 devices", "Unlimited films", "Early access trailers", "Download offline"] }, { name: "Industry", price: "$49.99", features: ["All Premium features", "Screenplay marketplace", "Producer tools", "Direct writer contact", "Priority support"] }].map((plan, i) => (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className={`relative rounded-2xl p-8 ${plan.popular ? "bg-[#C9A961]/10 border-2 border-[#C9A961]" : "bg-[#0a0a0a] border border-white/10"}`}>
                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C9A961] text-black px-4 py-1 rounded-full text-sm font-bold">Most Popular</span>}
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6"><span className="text-4xl font-black text-[#C9A961]">{plan.price}</span><span className="text-slate-500">/month</span></div>
                <ul className="space-y-3 mb-8">{plan.features.map((f) => <li key={f} className="flex items-center gap-3 text-slate-300 text-sm"><Check className="w-4 h-4 text-[#C9A961]" />{f}</li>)}</ul>
                <Link to="/auth?mode=register"><Button className={`w-full py-3 rounded-lg font-semibold ${plan.popular ? "bg-[#C9A961] text-black hover:bg-[#D4B872]" : "bg-white/10 text-white hover:bg-white/20"}`}>Start Free Trial</Button></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to start watching?</h2>
            <p className="text-xl text-slate-400 mb-8">Join millions of film lovers. Start your free trial today.</p>
            <form onSubmit={handleGetStarted} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:border-[#C9A961]/50 text-lg" />
              <Button type="submit" className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-4 rounded-lg font-bold text-lg flex items-center gap-2 whitespace-nowrap">Get Started<ChevronRight className="w-5 h-5" /></Button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 px-8 md:px-12 border-t border-[#C9A961]/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <img src={LOGO_URL} alt="Block Moon Studio" className="h-10" />
          <p className="text-slate-600 text-sm">© 2025 Block Moon Studio. An AEM Company.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="text-slate-500 hover:text-[#C9A961] text-sm">Terms</Link>
            <Link to="/privacy" className="text-slate-500 hover:text-[#C9A961] text-sm">Privacy</Link>
            <Link to="/contact" className="text-slate-500 hover:text-[#C9A961] text-sm">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SplashPage;
