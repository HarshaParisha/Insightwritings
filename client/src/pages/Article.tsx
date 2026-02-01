import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  ArrowLeft,
  Download,
  Share2,
  Calendar,
  User,
  Tag,
  BookOpen,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import type { Article, Journal, Category } from "@shared/schema";

export default function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);

  const { data: article, isLoading: articleLoading } = useQuery<Article>({
    queryKey: ["/api/articles", id],
  });

  const { data: journal } = useQuery<Journal>({
    queryKey: ["/api/journals/by-id", article?.journalId],
    enabled: !!article?.journalId,
  });

  const { data: category } = useQuery<Category>({
    queryKey: ["/api/categories/by-id", article?.categoryId],
    enabled: !!article?.categoryId,
  });

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format citation in APA 7th edition style
  const formatAPACitation = () => {
    if (!article) return "";
    
    const year = article.publishedAt ? new Date(article.publishedAt).getFullYear() : "n.d.";
    const journalName = journal?.name || "InsightWritings";
    
    // Build volume/issue/pages part
    let volumeIssuePart = "";
    if (article.volume) {
      volumeIssuePart = article.volume;
      if (article.issue) {
        volumeIssuePart += `(${article.issue})`;
      }
      if (article.pages) {
        volumeIssuePart += `, ${article.pages}`;
      }
    } else if (article.pages) {
      volumeIssuePart = article.pages;
    }
    
    // Build DOI part as URL
    const doiPart = article.doi ? `https://doi.org/${article.doi}` : "";
    
    // APA format: Author. (Year). Title. Journal, Volume(Issue), Pages. DOI
    let citation = `${article.authors}. (${year}). ${article.title}. ${journalName}`;
    if (volumeIssuePart) {
      citation += `, ${volumeIssuePart}`;
    }
    citation += ".";
    if (doiPart) {
      citation += ` ${doiPart}`;
    }
    
    return citation;
  };

  const handleCopyCitation = () => {
    if (!article) return;
    navigator.clipboard.writeText(formatAPACitation());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (articleLoading) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16">
          <Skeleton className="h-8 w-24 mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="h-40 w-full mb-8" />
          <Skeleton className="h-4 w-full" />
        </div>
      </PublicLayout>
    );
  }

  if (!article) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
          <h1 className="text-2xl font-bold mb-2">Article Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The article you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/journals">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Browse Journals
            </Button>
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <article className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link href={journal ? `/journals/${journal.slug}` : "/journals"} className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
              <ArrowLeft className="h-4 w-4 mr-1" />
              {journal ? `Back to ${journal.name}` : "Back to Journals"}
            </Link>

            <header className="mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {category && (
                  <Badge variant="secondary">{category.name}</Badge>
                )}
                {article.status === "published" && (
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                    Published
                  </Badge>
                )}
                <Badge variant="outline">Open Access</Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 font-serif">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  <span>{article.authors}</span>
                </div>
                {article.publishedAt && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(article.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                )}
                {journal && (
                  <Link href={`/journals/${journal.slug}`} className="flex items-center gap-1.5 hover:text-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>{journal.name}</span>
                  </Link>
                )}
              </div>

              {(article.volume || article.issue || article.pages || article.doi) && (
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-6">
                  {article.volume && <span>Volume {article.volume}</span>}
                  {article.issue && <span>Issue {article.issue}</span>}
                  {article.pages && <span>Pages {article.pages}</span>}
                  {article.doi && (
                    <a
                      href={`https://doi.org/${article.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      DOI: {article.doi}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {article.pdfUrl && (
                  <a href={article.pdfUrl} target="_blank" rel="noopener noreferrer">
                    <Button data-testid="button-download-pdf">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Button>
                  </a>
                )}
                <Button variant="outline" onClick={handleCopyLink} data-testid="button-share">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-2" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </>
                  )}
                </Button>
              </div>
            </header>

            <Separator className="my-8" />

            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Abstract</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {article.abstract}
                </p>
              </div>
            </section>

            {article.keywords && (
              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Keywords
                </h2>
                <div className="flex flex-wrap gap-2">
                  {article.keywords.split(",").map((keyword, i) => (
                    <Badge key={i} variant="secondary">
                      {keyword.trim()}
                    </Badge>
                  ))}
                </div>
              </section>
            )}

            <Separator className="my-8" />

            <section>
              <h2 className="text-xl font-semibold mb-4">Cite This Article</h2>
              <p className="text-xs text-muted-foreground mb-2">APA 7th Edition Format</p>
              <Card className="p-4 bg-muted/30">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid="citation-text">
                    {article.authors}. ({article.publishedAt ? new Date(article.publishedAt).getFullYear() : "n.d."}). {article.title}. <em>{journal?.name || "InsightWritings"}</em>
                    {article.volume && (
                      <>, <em>{article.volume}</em>{article.issue && `(${article.issue})`}</>
                    )}
                    {article.pages && <>, {article.pages}</>}.
                    {article.doi && (
                      <> <a href={`https://doi.org/${article.doi}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">https://doi.org/{article.doi}</a></>
                    )}
                  </p>
                  <Button variant="ghost" size="icon" onClick={handleCopyCitation} className="shrink-0" data-testid="button-copy-citation">
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </Card>
            </section>

            <Separator className="my-8" />

            <section>
              <h2 className="text-xl font-semibold mb-4">License</h2>
              <p className="text-sm text-muted-foreground">
                This article is available under the{" "}
                <a
                  href="https://creativecommons.org/licenses/by/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Creative Commons Attribution 4.0 International License (CC BY 4.0)
                </a>
                . You are free to share, copy, and redistribute the material in any medium or format, 
                and adapt, remix, transform, and build upon the material for any purpose, even commercially, 
                as long as you give appropriate credit.
              </p>
            </section>
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}
