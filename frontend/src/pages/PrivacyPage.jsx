import { motion } from "framer-motion";

const PrivacyPage = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: `Block Moon Studio ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.

Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site or use our services.`
    },
    {
      title: "2. Information We Collect",
      content: `We collect information that you provide directly to us, including:

Personal Information:
• Name and email address
• Account credentials
• Payment information
• Profile information

Automatically Collected Information:
• Device and browser information
• IP address and location data
• Usage data and viewing history
• Cookies and tracking technologies

Content You Provide:
• Screenplay submissions
• Reviews and ratings
• Messages and communications`
    },
    {
      title: "3. How We Use Your Information",
      content: `We use the information we collect to:

• Provide and maintain our services
• Process transactions and send related information
• Send promotional communications (with your consent)
• Personalize your experience and recommendations
• Analyze usage patterns and improve our services
• Protect against fraud and unauthorized access
• Comply with legal obligations
• Communicate with you about updates and changes`
    },
    {
      title: "4. Information Sharing",
      content: `We may share your information in the following circumstances:

With Service Providers:
We share information with third-party vendors who perform services on our behalf, such as payment processing, data analysis, and customer service.

With Business Partners:
For screenplay marketplace users, limited information may be shared between writers and producers to facilitate transactions.

For Legal Purposes:
We may disclose information when required by law, to protect our rights, or in response to valid legal requests.

With Your Consent:
We may share information for other purposes with your explicit consent.`
    },
    {
      title: "5. Data Security",
      content: `We implement appropriate technical and organizational measures to protect your personal information, including:

• Encryption of data in transit and at rest
• Regular security assessments
• Access controls and authentication
• Secure data storage practices

However, no method of transmission over the Internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.`
    },
    {
      title: "6. Cookies and Tracking",
      content: `We use cookies and similar tracking technologies to:

• Remember your preferences
• Understand how you use our services
• Provide personalized content
• Analyze site traffic and trends

Types of Cookies We Use:
• Essential cookies (required for site functionality)
• Performance cookies (analytics and optimization)
• Functional cookies (personalization)
• Advertising cookies (with consent)

You can control cookie preferences through your browser settings.`
    },
    {
      title: "7. Your Privacy Rights",
      content: `Depending on your location, you may have the following rights:

• Access: Request a copy of your personal data
• Correction: Update inaccurate information
• Deletion: Request removal of your data
• Portability: Receive your data in a portable format
• Opt-out: Unsubscribe from marketing communications
• Restriction: Limit how we process your data

To exercise these rights, please contact us at privacy@blockmoonstudio.com.`
    },
    {
      title: "8. Data Retention",
      content: `We retain your personal information for as long as necessary to:

• Provide our services to you
• Comply with legal obligations
• Resolve disputes and enforce agreements
• Maintain business records

When data is no longer needed, we securely delete or anonymize it.`
    },
    {
      title: "9. Children's Privacy",
      content: `Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.

If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately. We will take steps to remove such information from our systems.`
    },
    {
      title: "10. International Data Transfers",
      content: `Your information may be transferred to and processed in countries other than your country of residence. These countries may have different data protection laws.

When we transfer data internationally, we implement appropriate safeguards to protect your information, including:

• Standard contractual clauses
• Data processing agreements
• Compliance with applicable privacy frameworks`
    },
    {
      title: "11. Third-Party Links",
      content: `Our website may contain links to third-party websites and services. We are not responsible for the privacy practices of these external sites.

We encourage you to review the privacy policies of any third-party sites you visit.`
    },
    {
      title: "12. Changes to This Policy",
      content: `We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date.

We will notify you of material changes via email or through a prominent notice on our website.

Your continued use of our services after any changes indicates your acceptance of the updated policy.`
    },
    {
      title: "13. Contact Us",
      content: `If you have questions or concerns about this Privacy Policy or our data practices, please contact us:

Block Moon Studio
Privacy Team
123 Cinema Boulevard
Los Angeles, CA 90028

Email: privacy@blockmoonstudio.com
Phone: +1 (555) 123-4567

For EU residents, you may also contact your local data protection authority.`
    }
  ];

  return (
    <div data-testid="privacy-page" className="min-h-screen bg-[#020204]">
      {/* Hero Section */}
      <section className="relative py-20 px-8 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Privacy <span className="text-[#C9A961]">Policy</span>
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

export default PrivacyPage;
