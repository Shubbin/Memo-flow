import { useState, useEffect } from "react";
import { DataTable } from "@/components/DataTable";
import { PageHeader } from "@/components/PageHeader";
import { Plus, Trash2 } from "lucide-react";
import { api } from "@/services/api";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", head: "" });
  const [submitting, setSubmitting] = useState(false);

  const loadDepartments = async () => {
    try {
      const data = await api.getDepartments();
      setDepartments(data);
    } catch (err) {
      console.error('Failed to load departments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadDepartments(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createDepartment(form);
      setShowForm(false);
      setForm({ name: "", head: "" });
      await loadDepartments();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this department?")) return;
    try {
      await api.deleteDepartment(id);
      setDepartments(departments.filter((d: any) => d.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  const columns = [
    { key: "name", header: "Department" },
    { key: "head", header: "Department Head" },
    { key: "members", header: "Members" },
    { key: "memos", header: "Total Memos" },
    {
      key: "actions", header: "Actions",
      render: (item: Record<string, unknown>) => (
        <button onClick={() => handleDelete(item.id as number)} className="p-1.5 rounded hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive">
          <Trash2 className="h-4 w-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Departments" description="Manage organizational departments">
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> Add Department
        </button>
      </PageHeader>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm">
          <form onSubmit={handleCreate} className="bg-background rounded-2xl border border-border shadow-2xl p-8 w-full max-w-md space-y-4">
            <h2 className="text-lg font-bold text-foreground">Add Department</h2>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Department Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Department Head</label>
              <input type="text" value={form.head} onChange={(e) => setForm({ ...form, head: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20" />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 px-4 py-2 rounded-lg border border-input text-sm font-medium text-muted-foreground hover:bg-accent">Cancel</button>
              <button type="submit" disabled={submitting} className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60">
                {submitting ? "Creating..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading departments...</div>
      ) : (
        <DataTable columns={columns} data={departments} />
      )}
    </div>
  );
}
