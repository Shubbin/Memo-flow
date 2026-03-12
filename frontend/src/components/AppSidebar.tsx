import { useState, createContext, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Inbox, PenSquare, Send, Archive,
  Users, Building2, Shield, Bell, Activity, BarChart3,
  GitBranch, Settings, LogOut, ChevronLeft, ChevronRight, FileText, X
} from "lucide-react";

const menuSections = [
  {
    label: "Main",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
      { title: "Inbox", icon: Inbox, path: "/dashboard/inbox" },
      { title: "Create Memo", icon: PenSquare, path: "/dashboard/create-memo" },
      { title: "Sent Memos", icon: Send, path: "/dashboard/sent-memos" },
      { title: "Archive", icon: Archive, path: "/dashboard/archive" },
    ],
  },
  {
    label: "Administration",
    items: [
      { title: "Users", icon: Users, path: "/dashboard/users" },
      { title: "Departments", icon: Building2, path: "/dashboard/departments" },
      { title: "Roles", icon: Shield, path: "/dashboard/roles" },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Notifications", icon: Bell, path: "/dashboard/notifications" },
      { title: "Activity Log", icon: Activity, path: "/dashboard/activity-log" },
      { title: "Memo Analytics", icon: BarChart3, path: "/dashboard/analytics" },
      { title: "Workflow", icon: GitBranch, path: "/dashboard/workflow" },
    ],
  },
  {
    label: "",
    items: [
      { title: "Settings", icon: Settings, path: "/dashboard/settings" },
    ],
  },
];

// Context to control mobile drawer from navbar
const MobileSidebarContext = createContext<{
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}>({ mobileOpen: false, setMobileOpen: () => {} });

export const useMobileSidebar = () => useContext(MobileSidebarContext);

export function MobileSidebarProvider({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <MobileSidebarContext.Provider value={{ mobileOpen, setMobileOpen }}>
      {children}
    </MobileSidebarContext.Provider>
  );
}

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const location = useLocation();
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  const role = user?.role || "Staff";

  const filteredSections = menuSections.filter(section => {
    if (section.label === "Administration") {
      return ["Administrator", "Lecturer", "Dean", "HOD"].includes(role);
    }
    if (section.label === "System") {
      return role === "Administrator";
    }
    return true;
  });

  return (
    <>
      <nav className="flex-1 py-4 overflow-y-auto">
        {filteredSections.map((section, si) => (
          <div key={si} className="mb-4">
            {section.label && !collapsed && (
              <p className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider opacity-60">
                {section.label}
              </p>
            )}
            {section.items.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md text-sm font-medium transition-colors ${
                    active
                      ? "bg-secondary text-secondary-foreground"
                      : "text-primary-foreground/80 hover:bg-sidebar-accent hover:text-primary-foreground"
                  }`}
                  title={collapsed ? item.title : undefined}
                >
                  <item.icon className="h-4.5 w-4.5 shrink-0" />
                  {!collapsed && <span>{item.title}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-2 border-t border-sidebar-border">
        <button className="flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium text-primary-foreground/80 hover:bg-sidebar-accent hover:text-primary-foreground transition-colors w-full">
          <LogOut className="h-4.5 w-4.5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </>
  );
}

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { mobileOpen, setMobileOpen } = useMobileSidebar();

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-primary text-primary-foreground transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        } min-h-screen`}
      >
        <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
          <img src="/lasustech_logo.png" alt="Logo" className="h-8 w-auto shrink-0 brightness-0 invert" />
          {!collapsed && <span className="text-lg font-bold tracking-tight">MemoFlow</span>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto p-1 rounded hover:bg-sidebar-accent transition-colors"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
        <SidebarContent collapsed={collapsed} />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-primary text-primary-foreground flex flex-col animate-fade-in shadow-2xl">
            <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
              <img src="/lasustech_logo.png" alt="Logo" className="h-8 w-auto shrink-0 brightness-0 invert" />
              <span className="text-lg font-bold tracking-tight">MemoFlow</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="ml-auto p-1 rounded hover:bg-sidebar-accent transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
