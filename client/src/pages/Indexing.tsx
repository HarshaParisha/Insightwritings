import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Globe, Shield, Award } from "lucide-react";

import googleScholarLogo from "@assets/google-scholar-logo_1769586697562.png";
import crossrefLogo from "@assets/Crossref_1769586697561.png";
import doajLogo from "@assets/DOAJ_1769586697561.png";
import semanticScholarLogo from "@assets/Semantic_Scholar_1769586697560.png";
import researchGateLogo from "@assets/ResearchGate_1769587212145.png";
import academiaLogo from "@assets/Academia_edu_1769587212144.png";
import scilitLogo from "@assets/Scilit_1769587212144.png";
import roadLogo from "@assets/ROAD_1769587212143.png";
import citeFactorLogo from "@assets/CiteFactor_1769587212143.jpg";
import indexCopernicusLogo from "@assets/Index_Copernicus_1769587212142.png";
import orcidLogo from "@assets/ORCID_1769587212142.png";
import publonsLogo from "@assets/Publons_1769587212141.png";
import scienceGateLogo from "@assets/ScienceGate_1769587212141.png";
import ouciLogo from "@assets/OUCI_1769587212140.png";
import refSeekLogo from "@assets/RefSeek_1769587212139.png";

const indexingServices = [
  { name: "Google Scholar", category: "Search Engine", logo: googleScholarLogo },
  { name: "Crossref", category: "DOI Registration", logo: crossrefLogo },
  { name: "DOAJ", category: "Open Access Directory", logo: doajLogo },
  { name: "Semantic Scholar", category: "AI Research", logo: semanticScholarLogo },
  { name: "ResearchGate", category: "Academic Network", logo: researchGateLogo },
  { name: "Academia.edu", category: "Academic Network", logo: academiaLogo },
  { name: "WorldCat", category: "Library Catalog", logo: null },
  { name: "Scilit", category: "Scientific Literature", logo: scilitLogo },
  { name: "ROAD", category: "Open Access Resources", logo: roadLogo },
  { name: "CiteFactor", category: "Citation Index", logo: citeFactorLogo },
  { name: "Index Copernicus", category: "International Index", logo: indexCopernicusLogo },
  { name: "ORCID", category: "Researcher ID", logo: orcidLogo },
  { name: "Publons", category: "Peer Review", logo: publonsLogo },
  { name: "ScienceGate", category: "Research Discovery", logo: scienceGateLogo },
  { name: "OUCI", category: "Citation Index", logo: ouciLogo },
  { name: "RefSeek", category: "Academic Search", logo: refSeekLogo },
];

const features = [
  {
    icon: Globe,
    title: "Global Accessibility",
    description: "Our journals are freely accessible worldwide without any subscription barriers.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous peer-review process ensuring the highest academic standards.",
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Indexed in major databases for maximum visibility and citation potential.",
  },
  {
    icon: CheckCircle,
    title: "Compliance",
    description: "Following international publishing ethics and best practices.",
  },
];

export default function Indexing() {
  return (
    <PublicLayout>
      <div className="relative hero-pattern">
        <div className="absolute inset-0 dot-pattern" />
        <div className="container mx-auto px-4 py-12 md:py-16 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 animate-fade-in-up italic">
              Indexing & Abstracting
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in-up delay-1">
              InsightWritings is an Open Access Scientific Publishing forum. It is being organized by 
              like-minded researchers, scholars and academia working with prestigious institutions and 
              research organizations across the world. Our journals are indexed in the following indexing 
              sites and we will update the information on a timely basis.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-center mb-2">Our Indexing Partners</h2>
          <p className="text-center text-muted-foreground mb-8">
            Articles published in InsightWritings journals are indexed and abstracted in the following services
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {indexingServices.map((service) => (
            <Card
              key={service.name}
              className="p-6 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow bg-white dark:bg-card"
              data-testid={`indexing-service-${service.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="w-full h-20 flex items-center justify-center mb-3">
                {service.logo ? (
                  <img 
                    src={service.logo} 
                    alt={`${service.name} logo`}
                    className="max-h-16 max-w-full object-contain"
                  />
                ) : (
                  <span className="text-lg font-bold text-primary">{service.name}</span>
                )}
              </div>
              <Badge variant="secondary" className="text-xs">
                {service.category}
              </Badge>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-muted/30 rounded-lg p-8 text-center">
          <h3 className="text-xl font-semibold mb-4">Commitment to Open Access</h3>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-6">
            InsightWritings is committed to making scientific research freely available to everyone. 
            By publishing with us, your work gains maximum visibility and impact through our extensive 
            indexing network. We continuously work to expand our indexing partnerships to ensure your 
            research reaches the widest possible audience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="px-4 py-2">
              Open Access
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Peer Reviewed
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              DOI Assigned
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Globally Indexed
            </Badge>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
