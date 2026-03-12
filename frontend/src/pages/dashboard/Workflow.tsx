import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { ArrowRight } from "lucide-react";

const workflowSteps = [
  { label: "Staff", description: "Memo created and submitted" },
  { label: "Department Head", description: "Reviews and approves" },
  { label: "Director", description: "Final approval" },
  { label: "Distribution", description: "Distributed to recipients" },
];

const workflowItems = [
  { title: "Q2 Budget Allocation", step: 3, status: "Distributed" },
  { title: "IT Policy Update", step: 2, status: "Approved" },
  { title: "Security Protocol Revision", step: 1, status: "Pending" },
  { title: "Legal Compliance Notice", step: 1, status: "Rejected" },
  { title: "Annual Review Guidelines", step: 2, status: "Approved" },
];

const statusVariant = (s: string) =>
  s === "Distributed" ? "success" : s === "Approved" ? "default" : s === "Rejected" ? "destructive" : "warning";

export default function WorkflowPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader title="Memo Workflow" description="Track memo approval flow" />

      {/* Workflow visual */}
      <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-6">Approval Flow</h3>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {workflowSteps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <span className="text-lg font-bold text-primary">{i + 1}</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{step.label}</p>
                <p className="text-xs text-muted-foreground max-w-[120px]">{step.description}</p>
              </div>
              {i < workflowSteps.length - 1 && (
                <ArrowRight className="h-5 w-5 text-muted-foreground mx-2 shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Workflow items */}
      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Memo</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Current Step</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {workflowItems.map((item, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-medium text-foreground">{item.title}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{workflowSteps[item.step]?.label ?? "Complete"}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge variant={statusVariant(item.status) as "success" | "default" | "destructive" | "warning"}>{item.status}</StatusBadge>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-1">
                      {workflowSteps.map((_, si) => (
                        <div
                          key={si}
                          className={`h-2 flex-1 rounded-full ${
                            si <= item.step
                              ? item.status === "Rejected" ? "bg-destructive" : "bg-success"
                              : "bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
