import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Layers, Search, ArrowRight, BookOpen, FileText } from "lucide-react";
import type { Category, Journal, Article } from "@shared/schema";

export default function Categories() {
  const [search, setSearch] = useState("");

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: journals } = useQuery<Journal[]>({
    queryKey: ["/api/journals"],
  });

  const { data: articles } = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  const filteredCategories = categories?.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()) ||
    category.description?.toLowerCase().includes(search.toLowerCase())
  );

  const getCategoryStats = (categoryId: string) => {
    const categoryJournals = journals?.filter((j) => j.categoryId === categoryId) || [];
    const categoryArticles = articles?.filter((a) => a.categoryId === categoryId) || [];
    return { journalCount: categoryJournals.length, articleCount: categoryArticles.length };
  };

  const categoryIcons: Record<string, typeof Layers> = {
    medicine: Layers,
    engineering: Layers,
    "computer-science": Layers,
    law: Layers,
    education: Layers,
  };

  return (
    <PublicLayout>
      <section className="relative hero-pattern py-16">
        <div className="absolute inset-0 dot-pattern" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 animate-fade-in-up">
              <Layers className="h-3.5 w-3.5 mr-1.5" />
              Research Categories
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up delay-1 italic">
              Browse by Discipline
            </h1>
            <p className="text-lg text-muted-foreground animate-fade-in-up delay-2">
              Explore research across various academic disciplines and fields of study
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
              data-testid="input-search-categories"
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {categoriesLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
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
          ) : filteredCategories?.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCategories.map((category) => {
                const stats = getCategoryStats(category.id);
                const Icon = categoryIcons[category.slug] || Layers;
                return (
                  <Link key={category.id} href={`/categories/${category.slug}`}>
                    <Card className="h-full hover-elevate transition-all cursor-pointer group" data-testid={`card-category-${category.id}`}>
                      <CardHeader>
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <Icon className="h-7 w-7 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-lg leading-tight mb-2 group-hover:text-primary transition-colors">
                              {category.name}
                            </CardTitle>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <BookOpen className="h-3.5 w-3.5" />
                                {stats.journalCount} journals
                              </span>
                              <span className="flex items-center gap-1">
                                <FileText className="h-3.5 w-3.5" />
                                {stats.articleCount} articles
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {category.description || `Explore research in ${category.name.toLowerCase()}`}
                        </p>
                        <div className="flex items-center text-sm text-primary font-medium">
                          View Category
                          <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <Layers className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold mb-2">No Categories Found</h3>
              <p className="text-muted-foreground">
                {search
                  ? "Try adjusting your search criteria"
                  : "Check back soon for new categories"}
              </p>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
