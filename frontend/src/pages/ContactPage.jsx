import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div data-testid="contact-page" className="min-h-screen bg-[#020204]">
      {/* Hero Section */}
      <section className="relative py-20 px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get in <span className="text-[#C9A961]">Touch</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              Have questions, feedback, or partnership inquiries? 
              We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 px-8 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#111] border border-[#C9A961]/20 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A961]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#111] border border-[#C9A961]/20 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A961]/50 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#111] border border-[#C9A961]/20 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A961]/50 transition-colors"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-[#111] border border-[#C9A961]/20 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#C9A961]/50 transition-colors resize-none"
                    placeholder="Tell us more..."
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#C9A961] text-black hover:bg-[#D4B872] py-6 rounded-lg font-semibold text-base flex items-center justify-center gap-2"
                >
                  {submitting ? "Sending..." : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Building,
                    title: "Headquarters",
                    content: "Block Moon Studio\n123 Cinema Boulevard\nLos Angeles, CA 90028\nUnited States"
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "General: info@blockmoonstudio.com\nSupport: support@blockmoonstudio.com\nPress: press@blockmoonstudio.com"
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    content: "+1 (555) 123-4567\nMon-Fri: 9AM - 6PM PST"
                  },
                  {
                    icon: MessageSquare,
                    title: "Industry Inquiries",
                    content: "For screenplay submissions and\nproducer access requests,\nplease use our dedicated portals."
                  }
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#C9A961]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#C9A961]" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-slate-400 text-sm whitespace-pre-line">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-[#C9A961]/10">
                <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {["Twitter", "Instagram", "LinkedIn", "YouTube"].map((social) => (
                    <button
                      key={social}
                      className="px-4 py-2 bg-[#111] border border-[#C9A961]/20 rounded-lg text-slate-400 hover:text-[#C9A961] hover:border-[#C9A961]/40 transition-colors text-sm"
                    >
                      {social}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
