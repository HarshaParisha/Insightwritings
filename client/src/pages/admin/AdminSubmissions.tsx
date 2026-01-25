import { useQuery, useMutation } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Eye, Trash2, Loader2, Mail, FileText, ExternalLink } from "lucide-react";
import type { StoredManuscriptSubmission, Journal } from "@shared/schema";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  under_review: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  accepted: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  under_review: "Under Review",
  accepted: "Accepted",
  rejected: "Rejected",
};

export default function AdminSubmissions() {
  const { toast } = useToast();

  const { data: submissions, isLoading } = useQuery<StoredManuscriptSubmission[]>({
    queryKey: ["/api/admin/submissions"],
  });

  const { data: journals } = useQuery<Journal[]>({
    queryKey: ["/api/journals"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return apiRequest("PATCH", `/api/admin/submissions/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/submissions"] });
      toast({
        title: "Status updated",
        description: "The submission status has been updated.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/admin/submissions/${id}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/submissions"] });
      toast({
        title: "Submission deleted",
        description: "The submission has been removed.",
      });
    },
  });

  const getJournalName = (journalId: string) => {
    return journals?.find((j) => j.id === journalId)?.name || "Unknown Journal";
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manuscript Submissions</h1>
          <p className="text-muted-foreground">
            Review and manage manuscript submissions from authors
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              All Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : !submissions || submissions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No manuscript submissions yet.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Journal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {submissions.map((submission) => (
                    <TableRow key={submission.id}>
                      <TableCell className="whitespace-nowrap">
                        {new Date(submission.submittedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate font-medium">
                        {submission.title}
                      </TableCell>
                      <TableCell>{submission.authorName}</TableCell>
                      <TableCell>
                        <a
                          href={`mailto:${submission.email}`}
                          className="flex items-center gap-1 text-primary hover:underline"
                          data-testid={`link-email-${submission.id}`}
                        >
                          <Mail className="h-3 w-3" />
                          {submission.email}
                        </a>
                      </TableCell>
                      <TableCell className="max-w-[150px] truncate">
                        {getJournalName(submission.journalId)}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={submission.status}
                          onValueChange={(status) =>
                            updateStatusMutation.mutate({ id: submission.id, status })
                          }
                        >
                          <SelectTrigger className="w-[130px]" data-testid={`select-status-${submission.id}`}>
                            <SelectValue>
                              <Badge className={statusColors[submission.status]}>
                                {statusLabels[submission.status]}
                              </Badge>
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending" data-testid={`option-pending-${submission.id}`}>Pending</SelectItem>
                            <SelectItem value="under_review" data-testid={`option-under-review-${submission.id}`}>Under Review</SelectItem>
                            <SelectItem value="accepted" data-testid={`option-accepted-${submission.id}`}>Accepted</SelectItem>
                            <SelectItem value="rejected" data-testid={`option-rejected-${submission.id}`}>Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="icon" variant="ghost" data-testid={`button-view-${submission.id}`}>
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>{submission.title}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-sm font-medium text-muted-foreground">Author</p>
                                    <p>{submission.authorName}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                                    <a href={`mailto:${submission.email}`} className="text-primary hover:underline" data-testid={`dialog-email-${submission.id}`}>
                                      {submission.email}
                                    </a>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-muted-foreground">Journal</p>
                                    <p>{getJournalName(submission.journalId)}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-muted-foreground">Submitted</p>
                                    <p>{new Date(submission.submittedAt).toLocaleString()}</p>
                                  </div>
                                </div>
                                
                                {(submission.pdfUrl || submission.googleDriveLink) && (
                                  <div className="flex gap-2">
                                    {submission.pdfUrl && (
                                      <Button variant="outline" size="sm" asChild data-testid={`link-pdf-${submission.id}`}>
                                        <a href={submission.pdfUrl} target="_blank" rel="noopener noreferrer">
                                          <ExternalLink className="h-4 w-4 mr-2" />
                                          PDF URL
                                        </a>
                                      </Button>
                                    )}
                                    {submission.googleDriveLink && (
                                      <Button variant="outline" size="sm" asChild data-testid={`link-drive-${submission.id}`}>
                                        <a href={submission.googleDriveLink} target="_blank" rel="noopener noreferrer">
                                          <ExternalLink className="h-4 w-4 mr-2" />
                                          Google Drive
                                        </a>
                                      </Button>
                                    )}
                                  </div>
                                )}
                                
                                <div>
                                  <p className="text-sm font-medium text-muted-foreground mb-2">Abstract</p>
                                  <p className="text-sm bg-muted p-4 rounded-md whitespace-pre-wrap">
                                    {submission.abstract}
                                  </p>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          
                          <Button
                            size="icon"
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this submission?")) {
                                deleteMutation.mutate(submission.id);
                              }
                            }}
                            data-testid={`button-delete-${submission.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
