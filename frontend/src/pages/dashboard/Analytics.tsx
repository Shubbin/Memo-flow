import { useState, useEffect } from "react";
import { PageHeader } from "@/components/PageHeader";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { api } from "@/services/api";

const COLORS = ["hsl(217, 91%, 60%)", "hsl(220, 9%, 46%)", "hsl(142, 71%, 45%)"];

export default function AnalyticsPage() {
  const [deptData, setDeptData] = useState([]);
  const [visData, setVisData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [stats, setStats] = useState({ totalMemos: 0, totalUsers: 0, totalDepartments: 0, publicMemos: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const data = await api.getAnalytics();
        setStats(data.stats || {});
        setDeptData(data.deptData || []);
        setVisData(data.visData || []);
        setMonthlyData(data.monthlyData || []);
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAnalytics();
  }, []);

  if (loading) return <div className="animate-fade-in text-center text-muted-foreground py-20">Loading analytics...</div>;

  return (
    <div className="animate-fade-in">
      <PageHeader title="Memo Analytics" description="Live insights and statistics from the database" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Memos", value: stats.totalMemos },
          { label: "Total Users", value: stats.totalUsers },
          { label: "Departments", value: stats.totalDepartments },
          { label: "Public Memos", value: stats.publicMemos },
        ].map(({ label, value }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-5 shadow-card text-center">
            <p className="text-3xl font-bold text-primary">{value}</p>
            <p className="text-xs text-muted-foreground mt-1 font-medium">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Memos per Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={deptData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 92%)" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip />
              <Bar dataKey="memos" fill="hsl(224, 58%, 33%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-sm font-semibold text-foreground mb-4">Visibility Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={visData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value"
                label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {visData.map((_: unknown, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 shadow-card lg:col-span-2">
          <h3 className="text-sm font-semibold text-foreground mb-4">Monthly Memo Volume</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 92%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip />
              <Area type="monotone" dataKey="memos" stroke="hsl(217, 91%, 60%)" fill="hsl(217, 91%, 60%)" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
