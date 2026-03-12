import { Outlet } from "react-router-dom";
import { PublicNavbar } from "@/components/PublicNavbar";
import { PublicFooter } from "@/components/PublicFooter";

export default function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <PublicNavbar />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
