import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send } from "lucide-react";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";

export default function SentPage() {
  const [memos, setMemos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadSent = async () => {
      try {
        const data = await api.getSentMemos();
        setMemos(data);
      } catch (err) {
        console.error('Failed to load sent memos:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSent();
  }, []);

  const columns = [
    { key: "title", header: "Title" },
    { key: "department", header: "Department" },
    {
      key: "priority", header: "Priority",
      render: (item: Record<string, unknown>) => {
        const p = item.priority as string;
        const v = p === "High" ? "destructive" : p === "Medium" ? "warning" : "success";
        return <StatusBadge variant={v as "destructive" | "warning" | "success"}>{p}</StatusBadge>;
      },
    },
    {
      key: "visibility", header: "Visibility",
      render: (item: Record<string, unknown>) => (
        <StatusBadge variant={item.visibility === "Public" ? "success" : item.visibility === "Draft" ? "muted" : "default"}>{String(item.visibility)}</StatusBadge>
      ),
    },
    {
      key: "created_at", header: "Sent On",
      render: (item: Record<string, unknown>) => new Date(item.created_at as string).toLocaleDateString()
    },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Sent Memos" description="Memos you have created and sent">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Send className="h-4 w-4" />
          <span>{memos.length} memo{memos.length !== 1 ? 's' : ''} sent</span>
        </div>
      </PageHeader>

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading sent memos...</div>
      ) : memos.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          <Send className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No memos sent yet.</p>
        </div>
      ) : (
        <DataTable columns={columns} data={memos} onRowClick={(item) => navigate(`/dashboard/memo/${item.id}`)} />
      )}
    </div>
  );
}
