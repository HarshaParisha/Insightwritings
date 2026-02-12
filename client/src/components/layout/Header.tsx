import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, BookOpen, Send, Layers, Globe, Mail, FileText, Home } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
  gradient: string;
  activeColor: string;
}

const navItems: NavItem[] = [
  {
    href: "/",
    label: "Home",
    icon: <Home className="h-4 w-4" />,
    gradient: "radial-gradient(circle, rgba(45,212,191,0.15) 0%, rgba(20,184,166,0.06) 50%, rgba(13,148,136,0) 100%)",
    activeColor: "#14b8a6",
  },
  {
    href: "/journals",
    label: "Journals",
    icon: <BookOpen className="h-4 w-4" />,
    gradient: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%)",
    activeColor: "#3b82f6",
  },
  {
    href: "/categories",
    label: "Categories",
    icon: <Layers className="h-4 w-4" />,
    gradient: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(147,51,234,0.06) 50%, rgba(126,34,206,0) 100%)",
    activeColor: "#a855f7",
  },
  {
    href: "/about",
    label: "About",
    icon: <Globe className="h-4 w-4" />,
    gradient: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, rgba(22,163,74,0.06) 50%, rgba(21,128,61,0) 100%)",
    activeColor: "#22c55e",
  },
  {
    href: "/indexing",
    label: "Indexing",
    icon: <FileText className="h-4 w-4" />,
    gradient: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, rgba(234,88,12,0.06) 50%, rgba(194,65,12,0) 100%)",
    activeColor: "#f97316",
  },
  {
    href: "/contact",
    label: "Contact",
    icon: <Mail className="h-4 w-4" />,
    gradient: "radial-gradient(circle, rgba(239,68,68,0.15) 0%, rgba(220,38,38,0.06) 50%, rgba(185,28,28,0) 100%)",
    activeColor: "#ef4444",
  },
];

const glowVariants = {
  initial: { opacity: 0, scale: 0.8 },
  hover: {
    opacity: 1,
    scale: 2,
    transition: {
      opacity: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      scale: { duration: 0.5, type: "spring", stiffness: 300, damping: 25 },
    },
  },
};

const navGlowVariants = {
  initial: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

function NavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const iconStyle = isActive ? { color: item.activeColor } : {};

  return (
    <motion.li className="relative">
      <motion.div
        className="block rounded-full overflow-visible group relative"
        whileHover="hover"
        initial="initial"
      >
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none rounded-full"
          variants={glowVariants}
          style={{
            background: item.gradient,
            opacity: 0,
          }}
        />
        <Link href={item.href}>
          <span
            className={`flex items-center gap-1.5 px-3.5 py-2 relative z-10 bg-transparent transition-colors duration-200 rounded-full text-sm font-medium cursor-pointer ${
              isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid={`link-nav-${item.label.toLowerCase().replace(" ", "-")}`}
          >
            <span className="transition-colors duration-300" style={iconStyle}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </span>
        </Link>
      </motion.div>
    </motion.li>
  );
}

export function Header() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="container mx-auto px-6 pt-4 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2 shrink-0 pointer-events-auto px-3 py-1.5 rounded-full bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-3xl border border-white/30 shadow-[0_4px_24px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.4)] hover:from-white/20 hover:to-white/10 hover:border-white/40 hover:shadow-[0_8px_32px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.5)] transition-all duration-300 ease-out">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-md">
            <BookOpen className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight font-serif hidden sm:block drop-shadow-sm" data-testid="text-logo">
            InsightWritings
          </span>
        </Link>

        <motion.nav
          className="hidden md:block p-1.5 rounded-full bg-background/60 backdrop-blur-xl border border-border/30 shadow-lg relative overflow-hidden pointer-events-auto"
          initial="initial"
          whileHover="hover"
          data-testid="nav-pill"
        >
          <motion.div
            className="absolute -inset-2 rounded-full z-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at center, rgba(45,212,191,0.08) 0%, rgba(147,51,234,0.04) 40%, transparent 70%)",
            }}
            variants={navGlowVariants}
          />
          <ul className="flex items-center gap-0.5 relative z-10">
            {navItems.map((item) => (
              <NavLink key={item.label} item={item} isActive={location === item.href} />
            ))}
            <li className="relative ml-1">
              <Link href="/submit">
                <span
                  className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium cursor-pointer transition-opacity duration-200 hover:opacity-90"
                  data-testid="button-submit-manuscript"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit</span>
                </span>
              </Link>
            </li>
          </ul>
        </motion.nav>

        <div className="pointer-events-auto md:invisible">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="rounded-full bg-background/60 backdrop-blur-xl border border-border/30 shadow-md" data-testid="button-mobile-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <nav className="flex flex-col gap-2 mt-8">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={location === item.href ? "secondary" : "ghost"}
                      className="w-full justify-start gap-2"
                      onClick={() => setMobileOpen(false)}
                      data-testid={`link-mobile-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                    >
                      {item.icon}
                      {item.label}
                    </Button>
                  </Link>
                ))}
                <Link href="/submit">
                  <Button className="w-full mt-4" onClick={() => setMobileOpen(false)}>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Manuscript
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
