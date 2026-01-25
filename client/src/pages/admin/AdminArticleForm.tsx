import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useParams, useLocation } from "wouter";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Save, Send } from "lucide-react";
import { z } from "zod";
import { insertArticleSchema, type Article, type Journal, type Category } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

const articleFormSchema = insertArticleSchema.extend({
  title: z.string().min(5, "Title must be at least 5 characters"),
  authors: z.string().min(2, "Authors are required"),
  abstract: z.string().min(50, "Abstract must be at least 50 characters"),
});

type ArticleFormData = z.infer<typeof articleFormSchema>;

export default function AdminArticleForm() {
  const { id } = useParams<{ id?: string }>();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const isEditing = !!id && id !== "new";

  const { data: article, isLoading: articleLoading } = useQuery<Article>({
    queryKey: ["/api/admin/articles", id],
    enabled: isEditing,
  });

  const { data: journals } = useQuery<Journal[]>({
    queryKey: ["/api/journals"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const form = useForm<ArticleFormData>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: "",
      authors: "",
      abstract: "",
      keywords: "",
      journalId: "",
      categoryId: "",
      pdfUrl: "",
      status: "draft",
      doi: "",
      volume: "",
      issue: "",
      pages: "",
    },
  });

  useEffect(() => {
    if (article) {
      form.reset({
        title: article.title,
        authors: article.authors,
        abstract: article.abstract,
        keywords: article.keywords || "",
        journalId: article.journalId,
        categoryId: article.categoryId || "",
        pdfUrl: article.pdfUrl || "",
        status: article.status,
        doi: article.doi || "",
        volume: article.volume || "",
        issue: article.issue || "",
        pages: article.pages || "",
      });
    }
  }, [article, form]);

  const saveMutation = useMutation({
    mutationFn: async (data: ArticleFormData) => {
      if (isEditing) {
        return apiRequest("PATCH", `/api/admin/articles/${id}`, data);
      }
      return apiRequest("POST", "/api/admin/articles", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/articles"] });
      toast({
        title: isEditing ? "Article Updated" : "Article Created",
        description: isEditing ? "Your changes have been saved." : "The article has been created successfully.",
      });
      setLocation("/admin/articles");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save article. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ArticleFormData) => {
    saveMutation.mutate(data);
  };

  const handlePublish = () => {
    form.setValue("status", "published");
    form.handleSubmit(onSubmit)();
  };

  if (isEditing && articleLoading) {
    return (
      <AdminLayout>
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-8 w-48" />
          <Card>
            <CardContent className="p-6 space-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/articles">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">
              {isEditing ? "Edit Article" : "Create New Article"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isEditing ? "Update article details" : "Add a new article to your collection"}
            </p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Article Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter article title" {...field} data-testid="input-title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="authors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Authors *</FormLabel>
                      <FormControl>
                        <Input placeholder="John Smith, Jane Doe, et al." {...field} data-testid="input-authors" />
                      </FormControl>
                      <FormDescription>Separate multiple authors with commas</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="journalId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Journal *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-journal">
                              <SelectValue placeholder="Select journal" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {journals?.map((journal) => (
                              <SelectItem key={journal.id} value={journal.id}>
                                {journal.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="categoryId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value || ""}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {categories?.map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {category.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="abstract"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Abstract *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter the article abstract"
                          className="min-h-[200px] resize-none"
                          {...field}
                          data-testid="input-abstract"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords</FormLabel>
                      <FormControl>
                        <Input placeholder="machine learning, neural networks, deep learning" {...field} data-testid="input-keywords" />
                      </FormControl>
                      <FormDescription>Separate keywords with commas</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Publication Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="pdfUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>PDF URL</FormLabel>
                      <FormControl>
                        <Input placeholder="https://example.com/article.pdf" {...field} data-testid="input-pdf-url" />
                      </FormControl>
                      <FormDescription>Direct link to the PDF file</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <FormField
                    control={form.control}
                    name="doi"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>DOI</FormLabel>
                        <FormControl>
                          <Input placeholder="10.xxxx/xxxxx" {...field} data-testid="input-doi" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="volume"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Volume</FormLabel>
                        <FormControl>
                          <Input placeholder="1" {...field} data-testid="input-volume" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="issue"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Issue</FormLabel>
                        <FormControl>
                          <Input placeholder="1" {...field} data-testid="input-issue" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="pages"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pages</FormLabel>
                        <FormControl>
                          <Input placeholder="1-10" {...field} data-testid="input-pages" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row justify-end gap-3">
              <Link href="/admin/articles">
                <Button type="button" variant="outline" className="w-full sm:w-auto">
                  Cancel
                </Button>
              </Link>
              <Button
                type="submit"
                variant="secondary"
                disabled={saveMutation.isPending}
                data-testid="button-save-draft"
              >
                <Save className="h-4 w-4 mr-2" />
                Save as Draft
              </Button>
              <Button
                type="button"
                onClick={handlePublish}
                disabled={saveMutation.isPending}
                data-testid="button-publish"
              >
                <Send className="h-4 w-4 mr-2" />
                {isEditing ? "Update & Publish" : "Publish"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </AdminLayout>
  );
}
