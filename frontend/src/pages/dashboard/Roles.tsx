import { PageHeader } from "@/components/PageHeader";
import { Check, X } from "lucide-react";

const permissions = [
  "Create Memo", "Edit Memo", "Delete Memo", "Approve Memo", "View Analytics", "Manage Users",
];

const roles = [
  { name: "Admin", perms: [true, true, true, true, true, true] },
  { name: "Manager", perms: [true, true, false, true, true, false] },
  { name: "Staff", perms: [true, false, false, false, false, false] },
];

export default function RolesPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader title="Role Permissions" description="Define system roles and their access levels" />

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Permission</th>
                {roles.map((r) => (
                  <th key={r.name} className="text-center px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{r.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {permissions.map((perm, pi) => (
                <tr key={perm} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-medium text-foreground">{perm}</td>
                  {roles.map((r) => (
                    <td key={r.name} className="px-5 py-3.5 text-center">
                      {r.perms[pi] ? (
                        <Check className="h-4 w-4 text-success mx-auto" />
                      ) : (
                        <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
