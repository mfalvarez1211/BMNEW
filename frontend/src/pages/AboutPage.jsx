import { motion } from "framer-motion";
import { Film, Users, Award, Globe } from "lucide-react";

const AboutPage = () => {
  return (
    <div data-testid="about-page" className="min-h-screen bg-[#020204]">
      {/* Hero Section */}
      <section className="relative py-20 px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              About <span className="text-[#C9A961]">Block Moon Studio</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed mb-8">
              An AEM Company dedicated to bringing bold cinema to audiences worldwide 
              and connecting emerging filmmakers with industry professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-8 md:px-12 lg:px-16 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-[#C9A961] mb-8 text-center">Our Mission</h2>
            <p className="text-lg text-slate-300 leading-relaxed text-center max-w-3xl mx-auto">
              Block Moon Studio exists to democratize the film industry by providing a platform 
              where stories can stream and futures begin. We believe that great storytelling 
              knows no boundaries, and we're committed to showcasing diverse voices and 
              innovative narratives from around the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Film, value: "500+", label: "Films Streamed" },
              { icon: Users, value: "1M+", label: "Active Viewers" },
              { icon: Award, value: "50+", label: "Award Winners" },
              { icon: Globe, value: "120+", label: "Countries Reached" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="text-center"
              >
                <stat.icon className="w-10 h-10 text-[#C9A961] mx-auto mb-4" />
                <p className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 px-8 md:px-12 lg:px-16 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#C9A961] mb-12 text-center">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Stream Bold Cinema",
                description: "Curated selection of independent films, award winners, and international cinema available on-demand for our subscribers."
              },
              {
                title: "Screenplay Marketplace",
                description: "Connect screenwriters with producers through our exclusive marketplace, featuring acquisition-ready stories across all genres."
              },
              {
                title: "Industry Acquisition",
                description: "Partner with studios and production companies to identify and develop the next generation of groundbreaking films."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="bg-[#111] border border-[#C9A961]/10 rounded-xl p-8"
              >
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AEM Company Section */}
      <section className="py-16 px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Part of the AEM Family</h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Block Moon Studio is a proud subsidiary of AEM Company, a global leader in 
            entertainment and media. With the backing of AEM's extensive resources and 
            industry expertise, we're positioned to revolutionize how audiences discover 
            and experience independent cinema.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
