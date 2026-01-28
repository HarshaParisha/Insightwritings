import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Chatbot } from "@/components/Chatbot";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Journals from "@/pages/Journals";
import JournalDetail from "@/pages/JournalDetail";
import Categories from "@/pages/Categories";
import CategoryDetail from "@/pages/CategoryDetail";
import ArticlePage from "@/pages/Article";
import Contact from "@/pages/Contact";
import Indexing from "@/pages/Indexing";
import SubmitManuscript from "@/pages/SubmitManuscript";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AdminArticles from "@/pages/admin/AdminArticles";
import AdminArticleForm from "@/pages/admin/AdminArticleForm";
import AdminJournals from "@/pages/admin/AdminJournals";
import AdminJournalForm from "@/pages/admin/AdminJournalForm";
import AdminCategories from "@/pages/admin/AdminCategories";
import AdminCategoryForm from "@/pages/admin/AdminCategoryForm";
import AdminSubmissions from "@/pages/admin/AdminSubmissions";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/journals" component={Journals} />
      <Route path="/journals/:slug" component={JournalDetail} />
      <Route path="/categories" component={Categories} />
      <Route path="/categories/:slug" component={CategoryDetail} />
      <Route path="/articles/:id" component={ArticlePage} />
      <Route path="/contact" component={Contact} />
      <Route path="/indexing" component={Indexing} />
      <Route path="/submit" component={SubmitManuscript} />
      
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/submissions" component={AdminSubmissions} />
      <Route path="/admin/articles" component={AdminArticles} />
      <Route path="/admin/articles/new" component={AdminArticleForm} />
      <Route path="/admin/articles/:id" component={AdminArticleForm} />
      <Route path="/admin/journals" component={AdminJournals} />
      <Route path="/admin/journals/new" component={AdminJournalForm} />
      <Route path="/admin/journals/:id" component={AdminJournalForm} />
      <Route path="/admin/categories" component={AdminCategories} />
      <Route path="/admin/categories/new" component={AdminCategoryForm} />
      <Route path="/admin/categories/:id" component={AdminCategoryForm} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function ChatbotWrapper() {
  const [location] = useLocation();
  const isAdminPage = location.startsWith("/admin");
  
  if (isAdminPage) return null;
  return <Chatbot />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <ChatbotWrapper />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
