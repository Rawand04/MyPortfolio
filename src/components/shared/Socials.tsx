import { useLanguage } from "@/hooks/useLanguage";
import { profile } from "@/lib/content";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Socials = () => {
  const { isArabic } = useLanguage();
  return (
    <div className="flex flex-wrap gap-3">
      {profile.socials.map((link) => (
        <Link
          key={link.label}
          to={link.href}
          target="_blank"
          className="group glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:elevate-float"
        >
          {link.label}
          {isArabic ? (
            <ArrowUpLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
          ) : (
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          )}
        </Link>
      ))}
    </div>
  );
};

export default Socials;
