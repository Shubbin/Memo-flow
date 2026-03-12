import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/useTheme";

// Layouts
import DashboardLayout from "./layouts/DashboardLayout";
import PublicLayout from "./layouts/PublicLayout";

// Components
import { ProtectedRoute } from "./components/ProtectedRoute";

// Auth Pages
import LoginPage from "./pages/auth/Login";

// Dashboard Pages
import DashboardPage from "./pages/dashboard/Dashboard";
import InboxPage from "./pages/dashboard/Inbox";
import MemoDetailPage from "./pages/dashboard/MemoDetail";
import CreateMemoPage from "./pages/dashboard/CreateMemo";
import SentMemosPage from "./pages/dashboard/Sent";
import ArchivePage from "./pages/dashboard/Archive";
import UsersPage from "./pages/dashboard/Users";
import DepartmentsPage from "./pages/dashboard/Departments";
import RolesPage from "./pages/dashboard/Roles";
import NotificationsPage from "./pages/dashboard/Notifications";
import ActivityLogPage from "./pages/dashboard/ActivityLog";
import AnalyticsPage from "./pages/dashboard/Analytics";
import WorkflowPage from "./pages/dashboard/Workflow";
import SettingsPage from "./pages/dashboard/Settings";
import HelpSupportPage from "./pages/dashboard/HelpSupport";

// Public Pages
import HomePage from "./pages/public/Home";
import AboutPage from "./pages/public/About";
import MemosPage from "./pages/public/Memos";
import PublicMemoViewPage from "./pages/public/MemoView";
import BlogPage from "./pages/public/Blog";
import ContactPage from "./pages/public/Contact";
import NotFound from "./pages/public/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/memos" element={<MemosPage />} />
              <Route path="/memos/:id" element={<PublicMemoViewPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Dashboard Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/dashboard/inbox" element={<InboxPage />} />
                <Route path="/dashboard/memo/:id" element={<MemoDetailPage />} />
                <Route path="/dashboard/create-memo" element={<CreateMemoPage />} />
                <Route path="/dashboard/sent-memos" element={<SentMemosPage />} />
                <Route path="/dashboard/archive" element={<ArchivePage />} />
                <Route path="/dashboard/users" element={<UsersPage />} />
                <Route path="/dashboard/departments" element={<DepartmentsPage />} />
                <Route path="/dashboard/roles" element={<RolesPage />} />
                <Route path="/dashboard/notifications" element={<NotificationsPage />} />
                <Route path="/dashboard/activity-log" element={<ActivityLogPage />} />
                <Route path="/dashboard/analytics" element={<AnalyticsPage />} />
                <Route path="/dashboard/workflow" element={<WorkflowPage />} />
                <Route path="/dashboard/settings" element={<SettingsPage />} />
                <Route path="/dashboard/help" element={<HelpSupportPage />} />
              </Route>
            </Route>

            {/* Redirect root to dashboard if logged in could be handled in Home or via logic here if preferred, but usually / is the public entry */}
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
