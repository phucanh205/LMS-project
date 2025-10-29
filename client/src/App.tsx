import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SignInPage from "@/pages/SignInPage";
import SignUpPage from "@/pages/SignUpPage";
import VerificationPage from "@/pages/VerificationPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import ClassesPage from "@/pages/ClassesPage";
import CreateClassPage from "@/pages/CreateClassPage";
import ManageStudentsPage from "@/pages/ManageStudentsPage";
import ClassFilesPage from "@/pages/ClassFilesPage";
import AttendancePage from "@/pages/AttendancePage";
import NotificationsPage from "@/pages/NotificationsPage";
import ProfilePage from "@/pages/ProfilePage";
import FilesPage from "@/pages/FilesPage";
import DashboardPage from "@/pages/DashboardPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/signin" component={SignInPage} />
      <Route path="/signup" component={SignUpPage} />
      <Route path="/verification" component={VerificationPage} />
      <Route path="/reset-password" component={ResetPasswordPage} />
      <Route path="/forgot-password" component={ResetPasswordPage} />
      
      {/* Main app routes */}
      <Route path="/classes" component={ClassesPage} />
      <Route path="/classes/create" component={CreateClassPage} />
      <Route path="/classes/:id/students" component={ManageStudentsPage} />
      <Route path="/classes/:id/files" component={ClassFilesPage} />
      <Route path="/attendance" component={AttendancePage} />
      <Route path="/notifications" component={NotificationsPage} />
      <Route path="/profile" component={ProfilePage} />
      <Route path="/files" component={FilesPage} />
      <Route path="/dashboard" component={DashboardPage} />
      
      {/* Redirect root to classes (main page after login) */}
      <Route path="/">
        {() => <Redirect to="/classes" />}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
