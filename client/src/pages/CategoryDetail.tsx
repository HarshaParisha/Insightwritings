import { useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Layers,
  Search,
  ArrowLeft,
  BookOpen,
  FileText,
  Clock,
  ArrowRight,
} from "lucide-react";
import type { Category, Journal, Article } from "@shared/schema";

export default function CategoryDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("journals");

  const { data: category, isLoading: categoryLoading } = useQuery<Category>({
    queryKey: ["/api/categories", slug],
  });

  const { data: journals, isLoading: journalsLoading } = useQuery<Journal[]>({
    queryKey: ["/api/categories", slug, "journals"],
    enabled: !!category,
  });

  const { data: articles, isLoading: articlesLoading } = useQuery<Article[]>({
    queryKey: ["/api/categories", slug, "articles"],
    enabled: !!category,
  });

  const filteredJournals = journals?.filter((journal) =>
    journal.name.toLowerCase().includes(search.toLowerCase()) ||
    journal.description?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredArticles = articles?.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase()) ||
    article.authors.toLowerCase().includes(search.toLowerCase())
  );

  if (categoryLoading) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16">
          <Skeleton className="h-8 w-24 mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
        </div>
      </PublicLayout>
    );
  }

  if (!category) {
    return (
      <PublicLayout>
        <div className="container mx-auto px-4 py-16 text-center">
          <Layers className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
          <h1 className="text-2xl font-bold mb-2">Category Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The category you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/categories">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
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
          <Link href="/categories" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Categories
          </Link>
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Layers className="h-10 w-10 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2 italic">{category.name}</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                {category.description || `Explore research and publications in ${category.name.toLowerCase()}`}
              </p>
              <div className="flex items-center gap-3 mt-4">
                <Badge variant="secondary">
                  <BookOpen className="h-3 w-3 mr-1" />
                  {journals?.length || 0} Journals
                </Badge>
                <Badge variant="secondary">
                  <FileText className="h-3 w-3 mr-1" />
                  {articles?.length || 0} Articles
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={`Search ${activeTab}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="journals" data-testid="tab-journals">
                <BookOpen className="h-4 w-4 mr-2" />
                Journals ({journals?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="articles" data-testid="tab-articles">
                <FileText className="h-4 w-4 mr-2" />
                Articles ({articles?.length || 0})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="journals" className="mt-6">
              {journalsLoading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Card key={i}>
                      <CardHeader>
                        <Skeleton className="h-12 w-12 rounded-lg mb-4" />
                        <Skeleton className="h-6 w-3/4" />
                      </CardHeader>
                      <CardContent>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-2/3" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredJournals?.length ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredJournals.map((journal) => (
                    <Link key={journal.id} href={`/journals/${journal.slug}`}>
                      <Card className="h-full hover-elevate transition-all cursor-pointer group" data-testid={`card-journal-${journal.id}`}>
                        <CardHeader>
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                              <BookOpen className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                              {journal.name}
                            </CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                            {journal.description || "Explore research in this journal"}
                          </p>
                          <div className="flex items-center text-sm text-primary font-medium">
                            View Journal
                            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-muted-foreground">No journals found in this category</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="articles" className="mt-6">
              {articlesLoading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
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
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <h3 className="text-lg font-semibold leading-tight hover:text-primary transition-colors">
                              {article.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">{article.authors}</p>
                            <p className="text-sm text-muted-foreground line-clamp-2">{article.abstract}</p>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                            <Clock className="h-4 w-4" />
                            {article.publishedAt
                              ? new Date(article.publishedAt).toLocaleDateString()
                              : "Draft"}
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-muted-foreground">No articles found in this category</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </PublicLayout>
  );
}
