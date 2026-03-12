import { useState, useEffect } from "react";
import { Activity } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";

const actionColors: Record<string, string> = {
  "LOGIN": "bg-success/10 text-success border-success/20",
  "CREATE_MEMO": "bg-primary/10 text-primary border-primary/20",
  "DELETE_MEMO": "bg-destructive/10 text-destructive border-destructive/20",
  "UPDATE_MEMO": "bg-warning/10 text-warning border-warning/20",
  "CREATE_USER": "bg-secondary/10 text-secondary border-secondary/20",
  "DELETE_USER": "bg-destructive/10 text-destructive border-destructive/20",
};

export default function ActivityLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        const data = await api.getActivityLog();
        setLogs(data);
      } catch (err) {
        console.error('Failed to load activity log:', err);
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, []);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Activity Log" description="System activity and audit trail for administrators" />

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading activity log...</div>
      ) : logs.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          <Activity className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No activity recorded yet.</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
          <div className="divide-y divide-border">
            {logs.map((log: any) => (
              <div key={log.id} className="flex items-start gap-4 px-6 py-4 hover:bg-accent/30 transition-colors">
                <div className={`text-xs font-bold px-2 py-1 rounded-md border shrink-0 mt-0.5 ${actionColors[log.action] || "bg-muted text-muted-foreground border-border"}`}>
                  {log.action}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{log.description || log.action}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground">{log.user_name || "System"}</span>
                    {log.user_role && <span className="text-xs text-muted-foreground">• {log.user_role}</span>}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">{new Date(log.created_at).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
