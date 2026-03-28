import { Link } from "react-router-dom";

// Logo URL
const LOGO_URL = "https://customer-assets.emergentagent.com/job_f76df559-b1c1-4d2d-a245-384b0be5cf2a/artifacts/l39ivz8k_MAIN%20LOGO_3%40300x.png";

const Footer = () => {
  return (
    <footer data-testid="main-footer" className="bg-[#020204] border-t border-[#C9A961]/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/films" className="flex items-center gap-2 mb-4">
              <img 
                src={LOGO_URL} 
                alt="Block Moon Studio" 
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Where Stories Stream and Futures Begin.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm text-[#C9A961] uppercase tracking-[0.2em] mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '1rem' }}>
              Platform
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/films"
                  data-testid="footer-films"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Browse Films
                </Link>
              </li>
              <li>
                <Link
                  to="/trailers"
                  data-testid="footer-trailers"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Watch Trailers
                </Link>
              </li>
              <li>
                <Link
                  to="/screenplays"
                  data-testid="footer-screenplays"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Screenplay Marketplace
                </Link>
              </li>
            </ul>
          </div>

          {/* Industry */}
          <div>
            <h4 className="text-sm text-[#C9A961] uppercase tracking-[0.2em] mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '1rem' }}>
              Industry
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/screenplays"
                  data-testid="footer-producer-access"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Producer Access
                </Link>
              </li>
              <li>
                <Link
                  to="/auth?mode=register"
                  data-testid="footer-submit-screenplay"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Submit Screenplay
                </Link>
              </li>
              <li>
                <span className="text-sm text-slate-500" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Acquisition Info
                </span>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm text-[#C9A961] uppercase tracking-[0.2em] mb-4" style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '1rem' }}>
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  data-testid="footer-about"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  About Block Moon
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  data-testid="footer-contact"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  data-testid="footer-terms"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  data-testid="footer-privacy"
                  className="text-sm text-slate-500 hover:text-[#C9A961] transition-colors"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C9A961]/10 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600" style={{ fontFamily: 'Outfit, sans-serif' }}>
            © {new Date().getFullYear()} Block Moon Studio. All rights reserved.
          </p>
          <p className="text-xs text-[#C9A961]/60" style={{ fontFamily: 'Outfit, sans-serif' }}>
            An AEM Company · Stream bold cinema. Discover tomorrow's productions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
