import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
import {
  Send,
  FileText,
  CheckCircle,
  Clock,
  Shield,
  Upload,
  Link as LinkIcon,
} from "lucide-react";
import { manuscriptSubmissionSchema, type ManuscriptSubmission, type Journal } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

const salutations = ["Mr.", "Mrs.", "Ms.", "Dr.", "Prof."];

const articleTypes = [
  "Research Article",
  "Review Article",
  "Case Report",
  "Short Communication",
  "Editorial",
  "Letter to Editor",
  "Mini Review Article",
  "Commentary",
  "Conference Proceeding",
  "Meeting Report",
];

const countries = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany", "France",
  "India", "China", "Japan", "Brazil", "Mexico", "Spain", "Italy", "Netherlands",
  "Sweden", "Switzerland", "South Korea", "Singapore", "New Zealand", "Ireland",
  "Belgium", "Austria", "Norway", "Denmark", "Finland", "Portugal", "Poland",
  "South Africa", "Nigeria", "Kenya", "Egypt", "Israel", "United Arab Emirates",
  "Saudi Arabia", "Turkey", "Russia", "Ukraine", "Pakistan", "Bangladesh",
  "Indonesia", "Malaysia", "Thailand", "Vietnam", "Philippines", "Argentina",
  "Chile", "Colombia", "Peru", "Other",
];

export default function SubmitManuscript() {
  const { toast } = useToast();

  const { data: journals } = useQuery<Journal[]>({
    queryKey: ["/api/journals"],
  });

  const form = useForm<ManuscriptSubmission>({
    resolver: zodResolver(manuscriptSubmissionSchema),
    defaultValues: {
      salutation: "",
      authorName: "",
      email: "",
      phone: "",
      country: "",
      postalAddress: "",
      articleType: "",
      journalId: "",
      title: "",
      abstract: "",
      pdfUrl: "",
      googleDriveLink: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ManuscriptSubmission) => {
      const res = await apiRequest("POST", "/api/submit-manuscript", data);
      return res.json();
    },
    onSuccess: (data: { success: boolean; emailSent: boolean }) => {
      toast({
        title: "Manuscript Submitted",
        description: data.emailSent 
          ? "Thank you for your submission. Our editorial team will review it and contact you within 5-7 business days."
          : "Your manuscript was received. Note: Email notification could not be sent, but your submission is recorded.",
        duration: 10000,
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your manuscript. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ManuscriptSubmission) => {
    if (!data.pdfUrl && !data.googleDriveLink) {
      toast({
        title: "File Required",
        description: "Please provide either a PDF URL or Google Drive link for your manuscript.",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate(data);
  };

  return (
    <PublicLayout>
      <section className="relative hero-pattern py-16">
        <div className="absolute inset-0 dot-pattern" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 animate-fade-in-up">
              <Send className="h-3.5 w-3.5 mr-1.5" />
              Submit Your Research
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up delay-1 italic">
              Submit a Manuscript
            </h1>
            <p className="text-lg text-muted-foreground animate-fade-in-up delay-2">
              Share your research with the global academic community. 
              No submission charges apply.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold shrink-0">1</div>
              <div>
                <p className="font-medium text-sm">Submit</p>
                <p className="text-xs text-muted-foreground">Fill out the form</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-semibold shrink-0">2</div>
              <div>
                <p className="font-medium text-sm">Review</p>
                <p className="text-xs text-muted-foreground">Editorial evaluation</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-semibold shrink-0">3</div>
              <div>
                <p className="font-medium text-sm">Decision</p>
                <p className="text-xs text-muted-foreground">Accept or revise</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-semibold shrink-0">4</div>
              <div>
                <p className="font-medium text-sm">Publish</p>
                <p className="text-xs text-muted-foreground">Goes live</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Manuscript Submission Form
                  </CardTitle>
                  <CardDescription>
                    Fields marked with * are required
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {mutation.isSuccess && (
                    <div className={`mb-6 p-4 rounded-lg ${mutation.data?.emailSent !== false ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800'}`} data-testid="success-message">
                      <div className="flex items-center gap-3">
                        <CheckCircle className={`h-5 w-5 ${mutation.data?.emailSent !== false ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`} />
                        <div>
                          <p className={`font-medium ${mutation.data?.emailSent !== false ? 'text-green-800 dark:text-green-200' : 'text-yellow-800 dark:text-yellow-200'}`}>Manuscript Submitted Successfully</p>
                          <p className={`text-sm ${mutation.data?.emailSent !== false ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                            {mutation.data?.emailSent !== false 
                              ? "Our editorial team will review it and contact you within 5-7 business days."
                              : "Your submission was received. Note: Email notification could not be sent, but your submission is recorded."}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <FormField
                          control={form.control}
                          name="salutation"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Title *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-salutation">
                                    <SelectValue placeholder="Select" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {salutations.map((s) => (
                                    <SelectItem key={s} value={s}>{s}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="authorName"
                          render={({ field }) => (
                            <FormItem className="col-span-1 sm:col-span-3">
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="John Smith" {...field} data-testid="input-author-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="email@university.edu" {...field} data-testid="input-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone *</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="+1 234 567 8900" {...field} data-testid="input-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="country"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Country *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-country">
                                    <SelectValue placeholder="Select your country" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {countries.map((c) => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="articleType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Article Type *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-article-type">
                                    <SelectValue placeholder="Select article type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {articleTypes.map((type) => (
                                    <SelectItem key={type} value={type}>{type}</SelectItem>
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
                        name="postalAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Postal Address</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Institution, Street, City, State, Postal Code"
                                className="resize-none min-h-[80px]"
                                {...field}
                                data-testid="input-postal-address"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="journalId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Target Journal *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-journal">
                                  <SelectValue placeholder="Select a journal for your submission" />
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
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Manuscript Title *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter the full title of your manuscript" {...field} data-testid="input-title" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="abstract"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Abstract *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Provide a comprehensive abstract of your research (minimum 50 characters)"
                                className="min-h-[180px] resize-none"
                                {...field}
                                data-testid="input-abstract"
                              />
                            </FormControl>
                            <FormDescription>
                              Include background, methods, results, and conclusions.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="space-y-4 pt-4 border-t">
                        <h3 className="font-medium flex items-center gap-2">
                          <Upload className="h-4 w-4" />
                          Manuscript File *
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Provide your manuscript using one of the options below (PDF format preferred)
                        </p>

                        <FormField
                          control={form.control}
                          name="pdfUrl"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>PDF URL</FormLabel>
                              <FormControl>
                                <Input placeholder="https://example.com/manuscript.pdf" {...field} data-testid="input-pdf-url" />
                              </FormControl>
                              <FormDescription>
                                Direct link to a publicly accessible PDF file
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex items-center gap-4">
                          <div className="flex-1 h-px bg-border" />
                          <span className="text-sm text-muted-foreground">or</span>
                          <div className="flex-1 h-px bg-border" />
                        </div>

                        <FormField
                          control={form.control}
                          name="googleDriveLink"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="flex items-center gap-2">
                                <LinkIcon className="h-4 w-4" />
                                Google Drive Link
                              </FormLabel>
                              <FormControl>
                                <Input placeholder="https://drive.google.com/file/d/..." {...field} data-testid="input-drive-link" />
                              </FormControl>
                              <FormDescription>
                                Make sure sharing is set to "Anyone with the link can view"
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="pt-4 border-t">
                        <p className="text-sm text-muted-foreground mb-4">
                          Note: There are no submission charges. However, an article processing charge may be levied on each accepted manuscript.
                        </p>
                        <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending} data-testid="button-submit">
                          {mutation.isPending ? (
                            <>Submitting...</>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-2" />
                              Submit Manuscript
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">No Submission Fees</h3>
                    <p className="text-sm text-muted-foreground">
                      Submission is completely free of charge
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Quick Response</h3>
                    <p className="text-sm text-muted-foreground">
                      Initial review within 5-7 business days
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center shrink-0">
                    <Shield className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Secure Submission</h3>
                    <p className="text-sm text-muted-foreground">
                      Your manuscript is handled confidentially
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-muted/30">
                <h3 className="font-semibold mb-3">Submission Guidelines</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">*</span>
                    Original, unpublished work only
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">*</span>
                    PDF format preferred (max 20MB)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">*</span>
                    Include all author affiliations
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">*</span>
                    Proper citations and references
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">*</span>
                    Clear, concise abstract
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
