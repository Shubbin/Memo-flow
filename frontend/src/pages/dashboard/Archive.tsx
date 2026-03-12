import { useState, useEffect } from "react";
import { Archive } from "lucide-react";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";

export default function ArchivePage() {
  const [memos, setMemos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArchive = async () => {
      try {
        // Show drafts as archive
        const data = await api.getArchivedMemos();
        setMemos(data);
      } catch (err) {
        console.error('Failed to load archive:', err);
      } finally {
        setLoading(false);
      }
    };
    loadArchive();
  }, []);

  const columns = [
    { key: "title", header: "Title" },
    { key: "author_name", header: "Author" },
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
      key: "created_at", header: "Date",
      render: (item: Record<string, unknown>) => new Date(item.created_at as string).toLocaleDateString()
    },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Archive" description="Draft and archived memos">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Archive className="h-4 w-4" />
          <span>{memos.length} archived</span>
        </div>
      </PageHeader>

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading archive...</div>
      ) : memos.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          <Archive className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No archived memos.</p>
        </div>
      ) : (
        <DataTable columns={columns} data={memos} />
      )}
    </div>
  );
}
