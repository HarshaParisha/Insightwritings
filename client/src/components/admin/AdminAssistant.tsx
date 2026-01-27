import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles,
  X,
  FileText,
  Inbox,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import { Link } from "wouter";

interface AdminStats {
  totalArticles: number;
  totalJournals: number;
  totalCategories: number;
  publishedArticles: number;
  draftArticles: number;
  totalSubmissions: number;
  pendingSubmissions: number;
  underReviewSubmissions: number;
  acceptedSubmissions: number;
  rejectedSubmissions: number;
}

interface ActivityItem {
  id: number;
  type: "submission" | "article" | "info" | "alert";
  message: string;
  time: string;
  action?: { label: string; href: string };
}

export function AdminAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const { data: stats, refetch, dataUpdatedAt } = useQuery<AdminStats>({
    queryKey: ["/api/admin/stats"],
    refetchInterval: 86400000, // 24 hours (1 day)
    staleTime: 86400000, // Consider data fresh for 24 hours
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const getTimeOfDay = () => {
    return currentTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getDateString = () => {
    return currentTime.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  const getLastUpdated = () => {
    if (!dataUpdatedAt) return "Never";
    const updated = new Date(dataUpdatedAt);
    const now = new Date();
    const diffMs = now.getTime() - updated.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return updated.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const generateActivities = (): ActivityItem[] => {
    const activities: ActivityItem[] = [];
    let id = 0;

    if (stats) {
      if (stats.pendingSubmissions > 0) {
        activities.push({
          id: id++,
          type: "alert",
          message: `${stats.pendingSubmissions} manuscript${stats.pendingSubmissions > 1 ? "s" : ""} awaiting initial review`,
          time: "Action needed",
          action: { label: "Review", href: "/admin/submissions" },
        });
      }

      if (stats.underReviewSubmissions > 0) {
        activities.push({
          id: id++,
          type: "submission",
          message: `${stats.underReviewSubmissions} submission${stats.underReviewSubmissions > 1 ? "s" : ""} currently under review`,
          time: "In progress",
          action: { label: "View", href: "/admin/submissions" },
        });
      }

      if (stats.draftArticles > 0) {
        activities.push({
          id: id++,
          type: "article",
          message: `${stats.draftArticles} draft article${stats.draftArticles > 1 ? "s" : ""} ready to publish`,
          time: "Ready",
          action: { label: "Manage", href: "/admin/articles" },
        });
      }

      if (stats.totalSubmissions > 0 && stats.pendingSubmissions === 0 && stats.underReviewSubmissions === 0) {
        activities.push({
          id: id++,
          type: "info",
          message: "All submissions have been processed",
          time: "Complete",
        });
      }

      activities.push({
        id: id++,
        type: "info",
        message: `${stats.publishedArticles} articles published across ${stats.totalJournals} journals`,
        time: "Total",
      });
    }

    return activities;
  };

  const getQuickActions = () => [
    { label: "New Article", href: "/admin/articles/new", icon: FileText },
    { label: "View Submissions", href: "/admin/submissions", icon: Inbox },
    { label: "Manage Journals", href: "/admin/journals", icon: TrendingUp },
  ];

  const getPriorityTasks = () => {
    const tasks: string[] = [];
    if (stats) {
      if (stats.pendingSubmissions > 0) {
        tasks.push(`Review ${stats.pendingSubmissions} pending submission${stats.pendingSubmissions > 1 ? "s" : ""}`);
      }
      if (stats.underReviewSubmissions > 0) {
        tasks.push(`Follow up on ${stats.underReviewSubmissions} submission${stats.underReviewSubmissions > 1 ? "s" : ""} under review`);
      }
      if (stats.draftArticles > 0) {
        tasks.push(`Publish ${stats.draftArticles} draft article${stats.draftArticles > 1 ? "s" : ""}`);
      }
    }
    if (tasks.length === 0) {
      tasks.push("All caught up! No urgent tasks pending.");
    }
    return tasks;
  };

  const activities = generateActivities();
  const quickActions = getQuickActions();
  const priorityTasks = getPriorityTasks();

  const toggleAssistant = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {isOpen && (
        <Card className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-8 w-auto sm:w-96 h-[70vh] sm:h-[520px] max-h-[520px] flex flex-col z-[9998] shadow-2xl border-2" data-testid="admin-assistant-window">
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-t-lg">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              <span className="font-semibold">Admin Assistant</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white hover:bg-white/20"
              onClick={toggleAssistant}
              data-testid="button-close-assistant"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              <div className="text-center pb-2">
                <p className="text-lg font-semibold">{getGreeting()}, Admin!</p>
                <p className="text-sm text-muted-foreground">{getDateString()} - {getTimeOfDay()}</p>
              </div>

              <Separator />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    Today's Overview
                  </h4>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">{getLastUpdated()}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => refetch()}
                      data-testid="button-refresh-stats"
                    >
                      <RefreshCw className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                {stats && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-primary">{stats.totalSubmissions}</p>
                      <p className="text-xs text-muted-foreground">Total Submissions</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-orange-500">{stats.pendingSubmissions}</p>
                      <p className="text-xs text-muted-foreground">Pending Review</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-green-500">{stats.publishedArticles}</p>
                      <p className="text-xs text-muted-foreground">Published</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-blue-500">{stats.totalJournals}</p>
                      <p className="text-xs text-muted-foreground">Journals</p>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                  Priority Tasks
                </h4>
                <div className="space-y-2">
                  {priorityTasks.map((task, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      <span>{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Recent Activity
                </h4>
                <div className="space-y-2">
                  {activities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-2 p-2 rounded-lg bg-muted/30 text-sm"
                    >
                      {activity.type === "alert" && <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5 shrink-0" />}
                      {activity.type === "submission" && <Inbox className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />}
                      {activity.type === "article" && <FileText className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />}
                      {activity.type === "info" && <CheckCircle className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{activity.message}</p>
                        <div className="flex items-center justify-between mt-1">
                          <Badge variant="secondary" className="text-xs">{activity.time}</Badge>
                          {activity.action && (
                            <Link href={activity.action.href}>
                              <Button variant="ghost" size="sm" className="h-6 text-xs px-2" data-testid={`button-activity-${activity.id}`}>
                                {activity.action.label}
                                <ChevronRight className="h-3 w-3 ml-1" />
                              </Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <Users className="h-4 w-4 text-primary" />
                  Quick Actions
                </h4>
                <div className="grid grid-cols-1 gap-2">
                  {quickActions.map((action, index) => (
                    <Link key={index} href={action.href}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start"
                        data-testid={`button-quick-action-${index}`}
                      >
                        <action.icon className="h-4 w-4 mr-2" />
                        {action.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>

          <div className="p-3 border-t bg-muted/30">
            <p className="text-xs text-muted-foreground text-center">
              Click refresh to update stats - Auto-syncs daily
            </p>
          </div>
        </Card>
      )}

      <button
        className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 h-12 w-12 sm:h-14 sm:w-14 rounded-full shadow-2xl z-[9999] hover:scale-110 transition-transform bg-gradient-to-r from-violet-600 to-purple-600 text-white flex items-center justify-center cursor-pointer border-0"
        onClick={toggleAssistant}
        data-testid="button-open-assistant"
        style={{ position: 'fixed' }}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>
    </>
  );
}
