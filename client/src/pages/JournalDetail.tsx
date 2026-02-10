import { useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Search,
  ArrowLeft,
  FileText,
  Clock,
  SortDesc,
  Send,
} from "lucide-react";
import type { Journal, Article } from "@shared/schema";

export default function JournalDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const { data: journal, isLoading: journalLoading } = useQuery<Journal>({
    queryKey: ["/api/journals", slug],
  });

  const { data: articles, isLoading: articlesLoading } = useQuery<Article[]>({
    queryKey: ["/api/journals", slug, "articles"],
    enabled: !!journal,
  });

  const filteredArticles = articles
    ?.filter((article) =>
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.authors.toLowerCase().includes(search.toLowerCase()) ||
      article.abstract.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime();
      } else if (sortBy === "oldest") {
        return new Date(a.publishedAt || 0).getTime() - new Date(b.publishedAt || 0).getTime();
      } else {
        return a.title.localeCompare(b.title);
      }
    });

  if (journalLoading) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16">
          <Skeleton className="h-8 w-24 mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </div>
      </PublicLayout>
    );
  }

  if (!journal) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
          <h1 className="text-2xl font-bold mb-2">Journal Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The journal you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/journals">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Journals
            </Button>
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <section className="relative hero-pattern py-12 md:py-16">
        <div className="absolute inset-0 dot-pattern" />
        <div className="container mx-auto px-4 relative">
          <Link href="/journals" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Journals
          </Link>
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <BookOpen className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2 italic">{journal.name}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                {journal.description || "Explore cutting-edge research and publications in this journal."}
              </p>
              <div className="flex items-center gap-3 mt-4">
                <Badge variant="secondary">
                  {filteredArticles?.length || 0} Articles
                </Badge>
                <Badge variant="outline">Open Access</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles in this journal..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                data-testid="input-search-articles"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-sort">
                <SortDesc className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="title">Title A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {articlesLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Card key={i} className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-4 w-full" />
                </Card>
              ))}
            </div>
          ) : filteredArticles?.length ? (
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <Link key={article.id} href={`/articles/${article.id}`}>
                  <Card className="p-6 hover-elevate transition-all cursor-pointer" data-testid={`card-article-${article.id}`}>
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start gap-3">
                          <FileText className="h-5 w-5 text-primary mt-1 shrink-0" />
                          <div>
                            <h3 className="text-lg font-semibold leading-tight hover:text-primary transition-colors">
                              {article.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                              {article.authors}
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 ml-8">
                          {article.abstract}
                        </p>
                        {article.keywords && (
                          <div className="flex flex-wrap gap-1 ml-8 pt-2">
                            {article.keywords.split(",").slice(0, 4).map((keyword, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {keyword.trim()}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0 ml-8 lg:ml-0">
                        <Clock className="h-4 w-4" />
                        {article.publishedAt
                          ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })
                          : "Draft"}
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold mb-2">No Articles Found</h3>
              <p className="text-muted-foreground mb-4">
                {search
                  ? "Try adjusting your search criteria"
                  : "This journal doesn't have any published articles yet"}
              </p>
              <Link href="/submit">
                <Button data-testid="button-submit-article">
                  <Send className="h-4 w-4 mr-2" />
                  Submit Your Research
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
