import { Outlet } from "react-router-dom";
import { AppSidebar, MobileSidebarProvider } from "@/components/AppSidebar";
import { AppNavbar } from "@/components/AppNavbar";

export default function DashboardLayout() {
  return (
    <MobileSidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <AppNavbar />
          <main className="flex-1 p-4 sm:p-6 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </MobileSidebarProvider>
  );
}
