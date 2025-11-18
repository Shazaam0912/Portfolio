import { motion } from "framer-motion";

const navLinks = [
  { label: "Studio", href: "#studio" },
  { label: "Work", href: "#work", active: true },
  { label: "Store", href: "#store" },
  { label: "Insight", href: "#insight" },
  { label: "Contact", href: "#contact" },
];

export const Navigation = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-6 left-6 z-50"
    >
      <div className="flex items-center gap-4 bg-pill rounded-full px-4 py-2.5 shadow-pill backdrop-blur-sm">
        {/* Logo */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary">
          <span className="text-primary-foreground text-xs font-bold">VV</span>
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                link.active
                  ? "text-primary bg-accent"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};
