import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Globe, Shield, Award } from "lucide-react";

const indexingServices = [
  { name: "Google Scholar", category: "Search Engine" },
  { name: "Crossref", category: "DOI Registration" },
  { name: "DOAJ", category: "Open Access Directory" },
  { name: "Semantic Scholar", category: "AI Research" },
  { name: "ResearchGate", category: "Academic Network" },
  { name: "Academia.edu", category: "Academic Network" },
  { name: "WorldCat", category: "Library Catalog" },
  { name: "Scilit", category: "Scientific Literature" },
  { name: "ROAD", category: "Open Access Resources" },
  { name: "CiteFactor", category: "Citation Index" },
  { name: "Index Copernicus", category: "International Index" },
  { name: "ORCID", category: "Researcher ID" },
  { name: "Publons", category: "Peer Review" },
  { name: "ScienceGate", category: "Research Discovery" },
  { name: "OUCI", category: "Citation Index" },
  { name: "RefSeek", category: "Academic Search" },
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
      <div className="bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              Indexing & Abstracting
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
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

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {indexingServices.map((service) => (
            <Card
              key={service.name}
              className="p-4 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow"
              data-testid={`indexing-service-${service.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className="w-full h-16 flex items-center justify-center mb-2">
                <span className="text-lg font-bold text-primary">{service.name}</span>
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
