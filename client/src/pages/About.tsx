import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Target,
  Heart,
  Shield,
  Users,
  BookOpen,
  Scale,
  Globe,
  Award,
} from "lucide-react";

const editorialBoard = [
  {
    name: "Dr. Sarah Chen",
    role: "Editor-in-Chief",
    affiliation: "Stanford University",
  },
  {
    name: "Prof. Michael Torres",
    role: "Managing Editor",
    affiliation: "MIT",
  },
  {
    name: "Dr. Emma Williams",
    role: "Associate Editor",
    affiliation: "Oxford University",
  },
  {
    name: "Prof. James Anderson",
    role: "Associate Editor",
    affiliation: "Cambridge University",
  },
];

export default function About() {
  return (
    <PublicLayout>
      <section className="relative hero-pattern py-16 md:py-24">
        <div className="absolute inset-0 dot-pattern" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 animate-fade-in-up">
              <Globe className="h-3.5 w-3.5 mr-1.5" />
              About Us
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up delay-1 italic">
              Democratizing Access to Knowledge
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in-up delay-2">
              InsightWritings is dedicated to making academic research freely available 
              to everyone, everywhere. We believe that knowledge should have no barriers.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded on the principle that research should be accessible to all, 
                InsightWritings removes the financial barriers that often prevent 
                researchers and readers from accessing valuable academic work.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We provide a platform where researchers can share their findings without 
                publication fees, while maintaining rigorous editorial standards through 
                our expert review process.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Accessibility</h4>
                    <p className="text-sm text-muted-foreground">Free for all readers and authors</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Quality</h4>
                    <p className="text-sm text-muted-foreground">Rigorous editorial review</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <p className="text-sm text-muted-foreground">Open Access</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">$0</div>
                <p className="text-sm text-muted-foreground">Publication Fees</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">CC BY</div>
                <p className="text-sm text-muted-foreground">License</p>
              </Card>
              <Card className="p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">DOI</div>
                <p className="text-sm text-muted-foreground">Assigned</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30" id="open-access">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Open Access Policy</h2>
            </div>
            <div className="prose prose-slate max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                All articles published by InsightWritings are immediately and permanently 
                free for everyone to read, download, copy, and distribute. We use the Creative 
                Commons Attribution (CC BY 4.0) license, which allows maximum dissemination while 
                ensuring authors receive proper credit for their work.
              </p>
              <h3 className="text-xl font-semibold mt-8 mb-4">What This Means for Authors</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Retain copyright to your work
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Your article is freely accessible worldwide
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Increased visibility and citation potential
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  No publication charges
                </li>
              </ul>
              <h3 className="text-xl font-semibold mt-8 mb-4">What This Means for Readers</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Free access to all published content
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Download and share articles freely
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  Use content for educational purposes
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  No subscription required
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" id="ethics">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Publication Ethics</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                InsightWritings is committed to maintaining the highest standards of 
                publication ethics. We follow the guidelines established by the Committee on 
                Publication Ethics (COPE).
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h4 className="font-semibold mb-2 text-foreground">For Authors</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Original, unpublished work only</li>
                    <li>• Proper attribution and citations</li>
                    <li>• Disclosure of conflicts of interest</li>
                    <li>• Ethical research conduct</li>
                  </ul>
                </Card>
                <Card className="p-6">
                  <h4 className="font-semibold mb-2 text-foreground">For Editors</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Fair and unbiased evaluation</li>
                    <li>• Confidential review process</li>
                    <li>• No discrimination</li>
                    <li>• Transparent decision-making</li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30" id="peer-review">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Review Process</h2>
            </div>
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Every manuscript submitted to InsightWritings undergoes careful review 
                by our editorial team. We prioritize quality, accuracy, and scholarly contribution.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">1</div>
                  <div>
                    <h4 className="font-semibold">Submission</h4>
                    <p className="text-sm text-muted-foreground">Author submits manuscript through our online form</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">2</div>
                  <div>
                    <h4 className="font-semibold">Initial Screening</h4>
                    <p className="text-sm text-muted-foreground">Editorial team checks for completeness and scope fit</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">3</div>
                  <div>
                    <h4 className="font-semibold">Editorial Review</h4>
                    <p className="text-sm text-muted-foreground">Thorough evaluation by subject matter experts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">4</div>
                  <div>
                    <h4 className="font-semibold">Decision</h4>
                    <p className="text-sm text-muted-foreground">Accept, revise, or decline with feedback</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">5</div>
                  <div>
                    <h4 className="font-semibold">Publication</h4>
                    <p className="text-sm text-muted-foreground">Accepted articles are published online with DOI</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Editorial Board</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our experienced editorial team ensures the highest quality standards for all publications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {editorialBoard.map((member) => (
              <Card key={member.name} className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-semibold text-primary">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h4 className="font-semibold">{member.name}</h4>
                <p className="text-sm text-primary">{member.role}</p>
                <p className="text-xs text-muted-foreground mt-1">{member.affiliation}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
