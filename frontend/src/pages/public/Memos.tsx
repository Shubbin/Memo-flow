import { Search, ChevronDown, GraduationCap, Building2, Calendar, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";
import { StatusBadge } from "@/components/StatusBadge";

interface Department {
  id: number;
  name: string;
}

interface Faculty {
  id: number;
  name: string;
  short_name: string;
  departments: Department[];
}

interface Memo {
  id: number;
  title: string;
  content: string;
  department: string;
  priority: string;
  created_at: string;
  author_name?: string;
}

export default function Memos() {
  const [allMemos, setAllMemos] = useState<Memo[]>([]);
  const [filteredMemos, setFilteredMemos] = useState<Memo[]>([]);
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [search, setSearch] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [selectedDept, setSelectedDept] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getMemos({ visibility: "Public" }),
      api.getFaculties(),
    ]).then(([memosData, facultiesData]) => {
      setAllMemos(memosData);
      setFilteredMemos(memosData);
      setFaculties(facultiesData);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = allMemos;
    if (search) {
      result = result.filter(m =>
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.content?.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedDept !== "All") {
      result = result.filter(m => m.department === selectedDept);
    } else if (selectedFaculty) {
      const deptNames = selectedFaculty.departments.map(d => d.name);
      result = result.filter(m => deptNames.includes(m.department));
    }
    setFilteredMemos(result);
  }, [search, selectedDept, selectedFaculty, allMemos]);

  const handleFacultyChange = (faculty: Faculty | null) => {
    setSelectedFaculty(faculty);
    setSelectedDept("All");
  };

  const clearFilters = () => {
    setSelectedFaculty(null);
    setSelectedDept("All");
    setSearch("");
  };

  const hasFilters = !!selectedFaculty || selectedDept !== "All" || !!search;

  const priorityVariant = (p: string) =>
    p === "High" ? "destructive" : p === "Medium" ? "warning" : "success";

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-background">
      {/* Hero Header */}
      <div className="bg-primary/5 border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-md">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">LASUSTECH Official Portal</span>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">Official Memos</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Browse official communications from all LASUSTECH colleges and departments. Use the filters below to find memos relevant to your college or programme.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Filter Panel ── */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider">Search & Filter</h2>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors font-medium">
                <X className="h-3.5 w-3.5" /> Clear all
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-1 relative">
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by title or content..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* College / Faculty */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                <span className="flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5" /> College</span>
              </label>
              <div className="relative">
                <select
                  value={selectedFaculty?.id ?? ""}
                  onChange={(e) => {
                    const f = faculties.find(f => f.id === Number(e.target.value)) || null;
                    handleFacultyChange(f);
                  }}
                  className="w-full appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                >
                  <option value="">All Colleges</option>
                  {faculties.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Department — only shows if a college is selected */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5" /> Department</span>
              </label>
              <div className="relative">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  disabled={!selectedFaculty}
                  className={`w-full appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-input text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                    selectedFaculty ? "bg-background cursor-pointer" : "bg-muted/40 cursor-not-allowed text-muted-foreground"
                  }`}
                >
                  <option value="All">
                    {selectedFaculty ? `All Departments (${selectedFaculty.departments.length})` : "Select a college first"}
                  </option>
                  {selectedFaculty?.departments.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {(selectedFaculty || selectedDept !== "All") && (
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
              <span className="text-xs text-muted-foreground font-medium">Active:</span>
              {selectedFaculty && (
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  <GraduationCap className="h-3 w-3" />
                  {selectedFaculty.short_name}
                  <button onClick={() => handleFacultyChange(null)} className="ml-0.5 hover:text-primary/60"><X className="h-2.5 w-2.5" /></button>
                </span>
              )}
              {selectedDept !== "All" && (
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold">
                  <Building2 className="h-3 w-3" />
                  {selectedDept}
                  <button onClick={() => setSelectedDept("All")} className="ml-0.5 hover:text-secondary/60"><X className="h-2.5 w-2.5" /></button>
                </span>
              )}
              <span className="ml-auto text-xs text-muted-foreground">{filteredMemos.length} memo{filteredMemos.length !== 1 ? "s" : ""} found</span>
            </div>
          )}
        </div>

        {/* ── College Quick-Select Tabs ── */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => handleFacultyChange(null)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${!selectedFaculty ? "bg-primary text-white border-primary shadow-sm" : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary bg-white"}`}
          >
            All Colleges
          </button>
          {faculties.map(f => (
            <button
              key={f.id}
              onClick={() => handleFacultyChange(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${selectedFaculty?.id === f.id ? "bg-primary text-white border-primary shadow-sm" : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary bg-white"}`}
            >
              {f.short_name}
            </button>
          ))}
        </div>

        {/* ── Memo Results ── */}
        {loading ? (
          <div className="py-20 text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent mb-4" />
            <p className="text-muted-foreground">Loading memos...</p>
          </div>
        ) : filteredMemos.length > 0 ? (
          <div className="space-y-4">
            {filteredMemos.map((memo) => (
              <div
                key={memo.id}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 min-w-0">
                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-primary/8 text-primary border border-primary/15">
                        <Building2 className="h-3 w-3" />
                        {memo.department}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(memo.created_at).toLocaleString("en-GB", { 
                          day: "numeric", 
                          month: "short", 
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </span>
                      <StatusBadge variant={priorityVariant(memo.priority) as "destructive" | "warning" | "success"}>
                        {memo.priority} Priority
                      </StatusBadge>
                    </div>
                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {memo.title}
                    </h3>
                    {/* Preview */}
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {memo.content?.substring(0, 180)}...
                    </p>
                  </div>
                  {/* CTA */}
                  <div className="flex items-center shrink-0">
                    <Link
                      to={`/memos/${memo.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
                    >
                      Read Memo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center bg-card border border-dashed border-border rounded-2xl">
            <GraduationCap className="h-14 w-14 mx-auto mb-4 text-muted-foreground/30" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No memos found</h3>
            <p className="text-muted-foreground text-sm">Try adjusting your filters or search query.</p>
            {hasFilters && (
              <button onClick={clearFilters} className="mt-4 px-4 py-2 text-sm font-semibold text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors">
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
