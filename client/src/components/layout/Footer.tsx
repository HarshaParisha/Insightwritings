import { Link } from "wouter";
import { BookOpen, Mail, MapPin, ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-tight">OpenAccess</span>
                <span className="text-xs text-muted-foreground -mt-1">Publishing</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Making research accessible to everyone. Free, open-access publishing for the global academic community.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/journals" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-journals">
                Browse Journals
              </Link>
              <Link href="/categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-categories">
                Categories
              </Link>
              <Link href="/submit" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-submit">
                Submit Manuscript
              </Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">
                About Us
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Policies</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/about#open-access" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Open Access Policy
              </Link>
              <Link href="/about#ethics" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Publication Ethics
              </Link>
              <Link href="/about#peer-review" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Peer Review Process
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contact Editorial Team
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <span>editorial@openaccess-publishing.org</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Global Open Access Initiative</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} OpenAccess Publishing. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              CC BY 4.0
              <ExternalLink className="h-3 w-3" />
            </a>
            <Link href="/admin" className="hover:text-foreground transition-colors" data-testid="link-admin">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
