import { Link } from "react-router-dom";
import { Moon } from "lucide-react";

const Footer = () => {
  return (
    <footer data-testid="main-footer" className="bg-[#020204] border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/films" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 flex items-center justify-center">
                <Moon className="w-4 h-4 text-[#020204]" />
              </div>
              <span className="font-heading text-lg font-semibold text-slate-100">
                Block Moon Studio
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Where Stories Stream and Futures Begin.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/films"
                  data-testid="footer-films"
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Browse Films
                </Link>
              </li>
              <li>
                <Link
                  to="/trailers"
                  data-testid="footer-trailers"
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Watch Trailers
                </Link>
              </li>
              <li>
                <Link
                  to="/screenplays"
                  data-testid="footer-screenplays"
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Screenplay Marketplace
                </Link>
              </li>
            </ul>
          </div>

          {/* Industry */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
              Industry
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/screenplays"
                  data-testid="footer-producer-access"
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Producer Access
                </Link>
              </li>
              <li>
                <Link
                  to="/auth?mode=register"
                  data-testid="footer-submit-screenplay"
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Submit Screenplay
                </Link>
              </li>
              <li>
                <span className="text-sm text-slate-500">
                  Acquisition Info
                </span>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-sm text-slate-500">About Block Moon</span>
              </li>
              <li>
                <span className="text-sm text-slate-500">Contact</span>
              </li>
              <li>
                <span className="text-sm text-slate-500">Terms of Service</span>
              </li>
              <li>
                <span className="text-sm text-slate-500">Privacy Policy</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Block Moon Studio. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Stream bold cinema. Discover tomorrow's productions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
