import { Clock } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 py-10 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2 text-foreground font-semibold">
        <Clock className="w-4 h-4 text-primary" />
        TimeTravel Agency
      </div>
      <p>© 2026 Time Travel Agency — Tous droits réservés à travers le temps.</p>
    </div>
  </footer>
);

export default Footer;
