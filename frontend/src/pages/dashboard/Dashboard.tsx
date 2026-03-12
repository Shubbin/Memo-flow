import { useState, useEffect } from "react";
import { FileText, Inbox, Building2, Users } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { AIChatAssistant } from "@/components/AIChatAssistant";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { api } from "@/services/api";

const COLORS = ["hsl(217, 91%, 60%)", "hsl(220, 9%, 46%)", "hsl(142, 71%, 45%)"];

const columns = [
  { key: "title", header: "Title" },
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
  { key: "created_at", header: "Date", render: (item: Record<string, unknown>) => new Date(item.created_at as string).toLocaleDateString() },
];

export default function DashboardPage() {
  const [userName, setUserName] = useState("User");
  const [recentMemos, setRecentMemos] = useState([]);
  const [stats, setStats] = useState({ totalMemos: 0, totalUsers: 0, totalDepartments: 0, publicMemos: 0 });
  const [deptData, setDeptData] = useState([]);
  const [visData, setVisData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const canSeeAnalytics = ["Administrator", "ICT", "Dean", "HOD"].includes(JSON.parse(localStorage.getItem("user") || "{}")?.role);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setUserName(JSON.parse(user).name.split(' ')[0]);
    }

    const loadData = async () => {
      try {
        setLoading(true);
        const memosData = await api.getMemos();
        setRecentMemos(memosData.slice(0, 5));

        if (canSeeAnalytics) {
          const analyticsData = await api.getAnalytics();
          setStats(analyticsData.stats);
          setDeptData(analyticsData.deptData || []);
          setVisData(analyticsData.visData || []);
          setMonthlyData(analyticsData.monthlyData || []);
        }
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [canSeeAnalytics]);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Dashboard" description={`Welcome back, ${userName}. Here's what's happening today.`} />

      {/* Stats */}
      {canSeeAnalytics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Total Memos" value={stats.totalMemos} icon={FileText} trend="Live data" trendUp />
          <StatCard title="Public Memos" value={stats.publicMemos} icon={Inbox} iconColor="bg-warning/10 text-warning" />
          <StatCard title="Departments" value={stats.totalDepartments} icon={Building2} iconColor="bg-success/10 text-success" />
          <StatCard title="Total Users" value={stats.totalUsers} icon={Users} iconColor="bg-secondary/10 text-secondary" />
        </div>
      )}

      {/* Recent memos table */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-3">Recent Memos</h2>
        {loading ? (
          <div className="text-center text-muted-foreground py-8">Loading...</div>
        ) : (
          <DataTable columns={columns} data={recentMemos} />
        )}
      </div>

      {/* Charts */}
      {canSeeAnalytics && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-card rounded-xl border border-border p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Memos per Department</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 92%)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Bar dataKey="memos" fill="hsl(224, 58%, 33%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Visibility Breakdown</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={visData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {visData.map((_: unknown, i: number) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {visData.map((d: {name: string; value: number}, i: number) => (
                <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  {d.name}: {d.value}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Activity</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 92%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Line type="monotone" dataKey="memos" stroke="hsl(217, 91%, 60%)" strokeWidth={2} dot={{ fill: "hsl(217, 91%, 60%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
      
      {/* AI Assistant */}
      <AIChatAssistant />
    </div>
  );
}
