import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, X, RefreshCw } from "lucide-react";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";

const deptList = ["All", "Administration", "Academic Affairs", "Computer Science", "Engineering", "Student Affairs", "Finance", "Human Resources"];
const priorities = ["All", "High", "Medium", "Low"];

export default function InboxPage() {
  const [memos, setMemos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [deptFilter, setDeptFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const navigate = useNavigate();

  const loadMemos = async () => {
    setLoading(true);
    try {
      const data = await api.getMemos();
      setMemos(data);
    } catch (err) {
      console.error('Failed to load memos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadMemos(); }, []);

  const activeFilterCount = [deptFilter !== "All", priorityFilter !== "All", dateFrom !== "", dateTo !== ""].filter(Boolean).length;
  const clearFilters = () => { setDeptFilter("All"); setPriorityFilter("All"); setDateFrom(""); setDateTo(""); };

  const filtered = memos.filter((m: any) => {
    const matchesSearch = m.title?.toLowerCase().includes(search.toLowerCase()) || m.author_name?.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "All" || m.department === deptFilter;
    const matchesPriority = priorityFilter === "All" || m.priority === priorityFilter;
    const matchesDateFrom = !dateFrom || m.created_at >= dateFrom;
    const matchesDateTo = !dateTo || m.created_at <= dateTo + "T23:59:59";
    return matchesSearch && matchesDept && matchesPriority && matchesDateFrom && matchesDateTo;
  });

  const columns = [
    {
      key: "title", header: "Memo Title",
      render: (item: Record<string, unknown>) => (
        <span className="font-medium">{String(item.title)}</span>
      ),
    },
    { key: "author_name", header: "Sender" },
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
      key: "visibility", header: "Type",
      render: (item: Record<string, unknown>) => (
        <StatusBadge variant={item.visibility === "Public" ? "success" : "default"}>{String(item.visibility)}</StatusBadge>
      ),
    },
    {
      key: "created_at", header: "Date",
      render: (item: Record<string, unknown>) => new Date(item.created_at as string).toLocaleDateString()
    },
  ];

  return (
    <div className="animate-fade-in">
      <PageHeader title="Inbox" description="All received memos">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search memos..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow w-48 sm:w-64" />
          </div>
          <button onClick={loadMemos} className="p-2 rounded-lg border border-input text-muted-foreground hover:bg-accent transition-colors" title="Refresh">
            <RefreshCw className="h-4 w-4" />
          </button>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`relative flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${showFilters || activeFilterCount > 0 ? "border-secondary bg-secondary/10 text-secondary" : "border-input text-muted-foreground hover:bg-accent"}`}>
            <Filter className="h-4 w-4" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex items-center justify-center h-5 w-5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold">{activeFilterCount}</span>
            )}
          </button>
        </div>
      </PageHeader>

      {showFilters && (
        <div className="bg-card rounded-xl border border-border shadow-card p-4 mb-4 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-foreground">Filters</h3>
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-secondary hover:underline font-medium"><X className="h-3 w-3" /> Clear all</button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Department</label>
              <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none">
                {deptList.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Priority</label>
              <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none">
                {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Date From</label>
              <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Date To</label>
              <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none" />
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading memos...</div>
      ) : (
        <DataTable columns={columns} data={filtered} onRowClick={(item) => navigate(`/dashboard/memo/${item.id}`)} />
      )}
    </div>
  );
}
