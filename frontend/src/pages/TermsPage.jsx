import { motion } from "framer-motion";

const TermsPage = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: `By accessing and using Block Moon Studio's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.

These Terms of Service apply to all users of the site, including without limitation users who are browsers, vendors, customers, merchants, and/or contributors of content.`
    },
    {
      title: "2. Description of Service",
      content: `Block Moon Studio provides a video-on-demand streaming platform featuring independent films, trailers, and a screenplay marketplace. Our services include:

• Streaming access to our film library
• Trailer viewing and discovery
• Screenplay marketplace for writers and producers
• User account management and watchlist features

We reserve the right to modify, suspend, or discontinue the service at any time without notice.`
    },
    {
      title: "3. User Accounts",
      content: `To access certain features of our service, you must register for an account. When you register, you agree to:

• Provide accurate and complete information
• Maintain the security of your password and account
• Accept responsibility for all activities under your account
• Notify us immediately of any unauthorized use

We reserve the right to terminate accounts that violate these terms or for any other reason at our sole discretion.`
    },
    {
      title: "4. Subscription and Payments",
      content: `Block Moon Studio offers various subscription plans. By subscribing, you agree to:

• Pay all applicable fees and charges
• Provide valid payment information
• Accept automatic renewal unless cancelled
• Understand that prices may change with notice

Refunds are handled on a case-by-case basis according to our refund policy.`
    },
    {
      title: "5. Content and Intellectual Property",
      content: `All content on Block Moon Studio, including but not limited to films, trailers, screenplays, text, graphics, logos, and software, is the property of Block Moon Studio or its content suppliers and is protected by international copyright laws.

You may not:
• Copy, distribute, or reproduce any content
• Modify or create derivative works
• Use content for commercial purposes without authorization
• Circumvent any digital rights management`
    },
    {
      title: "6. Screenplay Marketplace",
      content: `The screenplay marketplace is provided to facilitate connections between writers and producers. By using this service:

Writers agree to:
• Submit only original work they have rights to
• Provide accurate information about their submissions
• Understand that submission does not guarantee acquisition

Producers agree to:
• Use submitted materials only for evaluation purposes
• Maintain confidentiality of reviewed screenplays
• Conduct negotiations in good faith`
    },
    {
      title: "7. Prohibited Conduct",
      content: `You agree not to:

• Violate any applicable laws or regulations
• Infringe on intellectual property rights
• Transmit harmful or malicious code
• Attempt to gain unauthorized access to our systems
• Harass, abuse, or harm other users
• Use the service for any fraudulent purpose
• Share account credentials with others`
    },
    {
      title: "8. Limitation of Liability",
      content: `Block Moon Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from:

• Your use or inability to use the service
• Any unauthorized access to your account
• Any interruption or cessation of transmission
• Any bugs, viruses, or similar issues
• Any errors or omissions in any content

Our total liability shall not exceed the amount paid by you in the twelve months preceding the claim.`
    },
    {
      title: "9. Indemnification",
      content: `You agree to indemnify and hold harmless Block Moon Studio, its affiliates, officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses arising from:

• Your use of the service
• Your violation of these terms
• Your violation of any third-party rights
• Any content you submit or share`
    },
    {
      title: "10. Changes to Terms",
      content: `We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the service after any changes constitutes acceptance of the new terms.

We encourage you to review these terms periodically for updates.`
    },
    {
      title: "11. Governing Law",
      content: `These terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law provisions.

Any disputes arising from these terms shall be resolved in the courts of Los Angeles County, California.`
    },
    {
      title: "12. Contact Information",
      content: `For questions about these Terms of Service, please contact us at:

Block Moon Studio
Legal Department
123 Cinema Boulevard
Los Angeles, CA 90028
Email: legal@blockmoonstudio.com`
    }
  ];

  return (
    <div data-testid="terms-page" className="min-h-screen bg-[#020204]">
      {/* Hero Section */}
      <section className="relative py-20 px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Terms of <span className="text-[#C9A961]">Service</span>
            </h1>
            <p className="text-slate-400">
              Last updated: December 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8 px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {sections.map((section, index) => (
              <div 
                key={section.title}
                className="bg-[#0a0a0a] border border-[#C9A961]/10 rounded-xl p-6 md:p-8"
              >
                <h2 className="text-xl font-bold text-[#C9A961] mb-4">{section.title}</h2>
                <p className="text-slate-400 leading-relaxed whitespace-pre-line">{section.content}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
