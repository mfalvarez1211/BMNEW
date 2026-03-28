import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Sparkles, Target, Rocket, PenTool, Video, Mic, Tv, BookOpen,
  Film, Users, Award, Globe, ChevronRight, Play, FileText, Lightbulb,
  Eye, Clapperboard, Send, GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const AboutPage = () => {
  return (
    <div data-testid="about-page" className="min-h-screen bg-[#050505]">
      
      {/* Hero Section */}
      <section className="relative py-24 px-8 md:px-12 lg:px-16 overflow-hidden">
        {/* Background accents */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A961, transparent)' }} />
          <div className="absolute top-3/4 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A961, transparent)' }} />
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-3 mb-8">
              <Sparkles className="w-6 h-6 text-[#C9A961]" />
              <span 
                className="text-[#C9A961] text-sm uppercase tracking-[0.3em]"
                style={{ fontFamily: 'Space Grotesk, sans-serif' }}
              >
                About Us
              </span>
              <Sparkles className="w-6 h-6 text-[#C9A961]" />
            </div>
            
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 leading-tight"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
            >
              Bridging Stories <span className="text-[#C9A961]">&</span> Screen
            </h1>
            
            <p 
              className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-4xl mx-auto"
              style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 300 }}
            >
              We are a media company built to bridge the gap between storytelling and the screen industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Us Content */}
      <section className="py-20 px-8 md:px-12 lg:px-16 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <p 
              className="text-lg text-slate-300 leading-relaxed"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              We work with writers of all kinds—authors, aspiring screenwriters, and storytellers—who have powerful ideas but limited access to the film and entertainment space. Our goal is to help transform these ideas into screen-ready opportunities that can be understood, developed, and brought to life.
            </p>
            
            <p 
              className="text-lg text-slate-300 leading-relaxed"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Through a combination of creative development, visual production, and industry access, we support storytellers in turning their work into formats that producers, studios, and decision-makers can engage with.
            </p>
            
            <p 
              className="text-lg text-slate-300 leading-relaxed"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Alongside this, we operate a streaming platform that showcases curated films, original concepts, and emerging content. This allows us to not only support creators—but also demonstrate real execution, audience engagement, and industry relevance.
            </p>
            
            <div className="pt-8 border-t border-[#C9A961]/20">
              <p 
                className="text-2xl text-white leading-relaxed text-center italic"
                style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 300 }}
              >
                We are more than a service provider.<br />
                <span className="text-[#C9A961]">We are a gateway for stories to move beyond the page and into the screen.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-8 md:px-12 lg:px-16 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Target className="w-8 h-8 text-[#C9A961]" />
            </div>
            <h2 
              className="text-4xl md:text-5xl text-white mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
            >
              OUR MISSION
            </h2>
            <p 
              className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
              style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 300 }}
            >
              To empower storytellers by transforming their ideas into screen-ready opportunities and connecting them with the film industry.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Users,
                text: "Make the film and media industry more accessible to writers"
              },
              {
                icon: Film,
                text: "Bridge the gap between written stories and visual storytelling"
              },
              {
                icon: Eye,
                text: "Help compelling ideas get discovered, developed, and produced"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#0F0F11] border border-[#C9A961]/20 rounded-2xl p-8 hover:border-[#C9A961]/40 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-[#C9A961]/10 flex items-center justify-center mb-6 border border-[#C9A961]/30">
                  <item.icon className="w-7 h-7 text-[#C9A961]" />
                </div>
                <p 
                  className="text-white text-lg leading-relaxed"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 px-8 md:px-12 lg:px-16 bg-[#0A0A0A]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Rocket className="w-8 h-8 text-[#C9A961]" />
            </div>
            <h2 
              className="text-4xl md:text-5xl text-white mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
            >
              WHAT WE DO
            </h2>
            <p 
              className="text-xl text-slate-400 max-w-2xl mx-auto"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              We provide a clear pathway for storytellers to move from
            </p>
            <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
              {['Idea', 'Development', 'Visual Proof', 'Industry Exposure'].map((step, index) => (
                <div key={step} className="flex items-center gap-4">
                  <span 
                    className="text-[#C9A961] text-lg font-semibold uppercase tracking-wider"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {step}
                  </span>
                  {index < 3 && <ChevronRight className="w-5 h-5 text-[#C9A961]/50" />}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Story Development */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-[#0F0F11] border border-[#C9A961]/20 rounded-2xl p-8 hover:border-[#C9A961]/40 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#C9A961]/10 flex items-center justify-center border border-[#C9A961]/30">
                  <PenTool className="w-7 h-7 text-[#C9A961]" />
                </div>
                <h3 
                  className="text-2xl text-white"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
                >
                  STORY DEVELOPMENT
                </h3>
              </div>
              <p 
                className="text-slate-400 mb-6"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                We help shape and prepare stories for screen adaptation:
              </p>
              <ul className="space-y-3">
                {[
                  'Story and concept evaluation',
                  'Screenplay writing and adaptation',
                  'Logline and synopsis development',
                  'Pitch deck creation'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <div className="w-2 h-2 rounded-full bg-[#C9A961]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Visual Proof Creation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#0F0F11] border border-[#C9A961]/20 rounded-2xl p-8 hover:border-[#C9A961]/40 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#C9A961]/10 flex items-center justify-center border border-[#C9A961]/30">
                  <Video className="w-7 h-7 text-[#C9A961]" />
                </div>
                <h3 
                  className="text-2xl text-white"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
                >
                  VISUAL PROOF CREATION
                </h3>
              </div>
              <p 
                className="text-slate-400 mb-6"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                We bring stories into visual form:
              </p>
              <ul className="space-y-3">
                {[
                  'Proof-of-concept scenes',
                  'Concept trailers',
                  'Short film production'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <div className="w-2 h-2 rounded-full bg-[#C9A961]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p 
                className="text-[#C9A961] mt-6 text-sm italic"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                These assets help industry professionals see the potential of a story instantly.
              </p>
            </motion.div>

            {/* Industry Access */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-[#0F0F11] border border-[#C9A961]/20 rounded-2xl p-8 hover:border-[#C9A961]/40 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#C9A961]/10 flex items-center justify-center border border-[#C9A961]/30">
                  <Mic className="w-7 h-7 text-[#C9A961]" />
                </div>
                <h3 
                  className="text-2xl text-white"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
                >
                  INDUSTRY ACCESS
                </h3>
              </div>
              <p 
                className="text-slate-400 mb-6"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                We create real opportunities for exposure:
              </p>
              <ul className="space-y-3">
                {[
                  'Live pitch sessions',
                  'Curated submissions to producers',
                  'Story-to-producer matching'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <div className="w-2 h-2 rounded-full bg-[#C9A961]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Streaming Platform */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-[#0F0F11] border border-[#C9A961]/20 rounded-2xl p-8 hover:border-[#C9A961]/40 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#C9A961]/10 flex items-center justify-center border border-[#C9A961]/30">
                  <Tv className="w-7 h-7 text-[#C9A961]" />
                </div>
                <h3 
                  className="text-2xl text-white"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
                >
                  STREAMING PLATFORM
                </h3>
              </div>
              <p 
                className="text-slate-400 mb-6"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Our platform serves as a space to:
              </p>
              <ul className="space-y-3">
                {[
                  'Showcase curated films and original content',
                  'Feature selected creator projects',
                  'Build visibility and audience traction'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <div className="w-2 h-2 rounded-full bg-[#C9A961]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>

          {/* Education & Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 bg-gradient-to-r from-[#C9A961]/10 to-[#C9A961]/5 border border-[#C9A961]/30 rounded-2xl p-8"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-[#C9A961]/20 flex items-center justify-center border border-[#C9A961]/40">
                  <BookOpen className="w-10 h-10 text-[#C9A961]" />
                </div>
              </div>
              <div className="flex-grow text-center md:text-left">
                <h3 
                  className="text-2xl text-white mb-4"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
                >
                  EDUCATION & TOOLS
                </h3>
                <p 
                  className="text-slate-400 mb-4"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  We support storytellers at every stage:
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  {['Screenwriting guides', 'Pitching resources', 'Templates and development tools'].map((item, i) => (
                    <span 
                      key={i}
                      className="px-4 py-2 bg-[#C9A961]/10 border border-[#C9A961]/30 rounded-full text-white text-sm"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-8 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Film, value: "500+", label: "Films Streamed" },
              { icon: Users, value: "405K", label: "Active Viewers" },
              { icon: Award, value: "50+", label: "Award Winners" },
              { icon: Globe, value: "120+", label: "Countries Reached" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#C9A961]/10 flex items-center justify-center mx-auto mb-4 border border-[#C9A961]/30">
                  <stat.icon className="w-7 h-7 text-[#C9A961]" />
                </div>
                <p 
                  className="text-4xl md:text-5xl text-white mb-2"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  {stat.value}
                </p>
                <p className="text-slate-500 uppercase tracking-wider text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-8 md:px-12 lg:px-16 bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, #C9A961 0%, transparent 70%)' }} />
        </div>
        
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 
              className="text-4xl md:text-5xl text-white mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.02em' }}
            >
              Ready to Tell Your Story?
            </h2>
            <p 
              className="text-xl text-slate-400 mb-10"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Join the community of storytellers transforming their ideas into screen-ready opportunities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth?mode=register">
                <Button 
                  className="bg-[#C9A961] text-black hover:bg-[#D4B872] px-8 py-6 rounded-full font-semibold text-base flex items-center gap-2 uppercase tracking-wider"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  <Play className="w-5 h-5 fill-black" />
                  Get Started
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  variant="outline"
                  className="border-[#C9A961] text-[#C9A961] hover:bg-[#C9A961]/10 px-8 py-6 rounded-full font-semibold text-base flex items-center gap-2 uppercase tracking-wider"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  <Send className="w-5 h-5" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
