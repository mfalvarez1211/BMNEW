import { Link } from "react-router-dom";
import { FileText, DollarSign, Film, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ScreenplayCard = ({ screenplay }) => {
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Available":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "Optioned":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "In Talks":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  const getBudgetIcon = (budget) => {
    switch (budget) {
      case "Low":
        return "$";
      case "Mid":
        return "$$";
      case "High":
        return "$$$";
      default:
        return "$";
    }
  };

  return (
    <Link to={`/screenplays/${screenplay.id}`} data-testid={`screenplay-card-${screenplay.id}`}>
      <div className="screenplay-card group hover:border-white/20 transition-all duration-300">
        {/* Top Row */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h3 className="font-heading text-lg font-semibold text-slate-100 group-hover:text-white transition-colors line-clamp-1">
              {screenplay.title}
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              by {screenplay.writer_name || "Anonymous"}
            </p>
          </div>
          <Badge
            variant="outline"
            className={`shrink-0 ${getStatusBadgeClass(screenplay.status)}`}
          >
            {screenplay.status}
          </Badge>
        </div>

        {/* Logline */}
        <p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
          {screenplay.logline}
        </p>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Film className="w-3.5 h-3.5" />
            <span>{screenplay.genre}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <FileText className="w-3.5 h-3.5" />
            <span>{screenplay.format}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{screenplay.page_count} pages</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <DollarSign className="w-3.5 h-3.5" />
            <span>{getBudgetIcon(screenplay.budget_range)} {screenplay.budget_range}</span>
          </div>
        </div>

        {/* Hover Indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-highlight to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
      </div>
    </Link>
  );
};

export default ScreenplayCard;
