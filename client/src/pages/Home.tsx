import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PublicLayout } from "@/components/layout/PublicLayout";
import {
  Send,
  BookOpen,
  Users,
  Globe,
  FileText,
  ArrowRight,
  CheckCircle,
  Clock,
  Award,
} from "lucide-react";
import type { Article, Journal, Category } from "@shared/schema";

export default function Home() {
  const { data: stats } = useQuery<{ articles: number; journals: number; categories: number }>({
    queryKey: ["/api/stats"],
  });

  const { data: recentArticles, isLoading: articlesLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles/recent"],
  });

  const { data: featuredJournals, isLoading: journalsLoading } = useQuery<Journal[]>({
    queryKey: ["/api/journals/featured"],
  });

  return (
    <PublicLayout>
      <section className="relative overflow-hidden hero-pattern">
        <div className="absolute inset-0 dot-pattern" />
        <div className="container mx-auto px-4 py-24 md:py-36 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="px-4 py-1.5 animate-fade-in-up">
              <Globe className="h-3.5 w-3.5 mr-1.5" />
              100% Free Open Access
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] animate-fade-in-up delay-1">
              Advancing Knowledge Through{" "}
              <span className="text-primary italic">Open Research</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-2">
              Submit your research and contribute to the global academic community. 
              No barriers, no fees — just pure knowledge sharing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in-up delay-3">
              <Link href="/submit">
                <Button size="lg" className="w-full sm:w-auto" data-testid="button-hero-submit">
                  <Send className="h-4 w-4 mr-2" />
                  Submit Your Research
                </Button>
              </Link>
              <Link href="/journals">
                <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-hero-browse">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse Journals
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-b bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {stats?.articles?.toLocaleString() || "0"}+
              </div>
              <p className="text-sm text-muted-foreground">Published Articles</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {stats?.journals?.toLocaleString() || "0"}+
              </div>
              <p className="text-sm text-muted-foreground">Active Journals</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {stats?.categories?.toLocaleString() || "0"}+
              </div>
              <p className="text-sm text-muted-foreground">Research Categories</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">100%</div>
              <p className="text-sm text-muted-foreground">Open Access</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Publish With Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of researchers who trust our platform for accessible, ethical publishing
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover-elevate transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>No Publication Fees</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We believe research should be accessible. Submit your work without any financial barriers.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Expert Review</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every submission is carefully reviewed by our experienced editorial team before publication.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate transition-all">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Global Visibility</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Maximize your research impact with SEO-optimized articles and professional presentation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 italic">Featured Journals</h2>
              <p className="text-muted-foreground">
                Explore our diverse collection of academic journals
              </p>
            </div>
            <Link href="/journals">
              <Button variant="outline" data-testid="button-view-all-journals">
                View All Journals
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {journalsLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </CardContent>
                </Card>
              ))
            ) : featuredJournals?.length ? (
              featuredJournals.slice(0, 3).map((journal) => (
                <Link key={journal.id} href={`/journals/${journal.slug}`}>
                  <Card className="h-full hover-elevate transition-all cursor-pointer" data-testid={`card-journal-${journal.id}`}>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg leading-tight">{journal.name}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {journal.description || "Explore cutting-edge research in this field."}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No journals available yet. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 italic">Latest Publications</h2>
              <p className="text-muted-foreground">
                Recently published research articles
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            {articlesLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-4 w-full" />
                </Card>
              ))
            ) : recentArticles?.length ? (
              recentArticles.slice(0, 5).map((article) => (
                <Link key={article.id} href={`/articles/${article.id}`}>
                  <Card className="p-6 hover-elevate transition-all cursor-pointer" data-testid={`card-article-${article.id}`}>
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-semibold leading-tight hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {article.authors}
                        </p>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {article.abstract}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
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
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No articles published yet. Be the first to submit!</p>
                <Link href="/submit">
                  <Button className="mt-4">
                    <Send className="h-4 w-4 mr-2" />
                    Submit Manuscript
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 italic">Ready to Share Your Research?</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-lg">
            Join our growing community of researchers and make your work accessible to the world.
            No fees, no barriers — just pure knowledge sharing.
          </p>
          <Link href="/submit">
            <Button size="lg" variant="secondary" data-testid="button-cta-submit">
              <Send className="h-4 w-4 mr-2" />
              Submit Your Manuscript Today
            </Button>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
