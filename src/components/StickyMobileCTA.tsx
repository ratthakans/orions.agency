import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { contact } from "@/lib/site";

/** Sticky bottom action bar — mobile only. Hidden on /contact. */
const StickyMobileCTA = () => {
  const { pathname } = useLocation();
  if (pathname === "/contact") return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-foreground text-background border-t border-background/15 grid grid-cols-2">
      <Link
        to="/contact"
        className="flex min-h-11 items-center justify-center gap-2 py-3.5 btn-label hover:bg-orion transition-colors"
      >
        <span>เริ่มต้นบทสนทนา</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>
      <a
        href={contact.tel}
        className="flex min-h-11 items-center justify-center gap-2 py-3.5 btn-label bg-background text-foreground border-l border-foreground/15 hover:bg-orion hover:text-background transition-colors"
      >
        <Phone className="w-3.5 h-3.5" />
        <span>โทร</span>
      </a>
    </div>
  );
};

export default StickyMobileCTA;
