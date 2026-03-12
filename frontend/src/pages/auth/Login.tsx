import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Lock, Mail, AlertCircle, CheckCircle } from "lucide-react";
import { api } from "@/services/api";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await api.login({ email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-primary items-center justify-center p-12">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i0.wp.com/www.theimpactnewspaper.com/wp-content/uploads/2026/02/IMG-20260212-WA0052-e1770933066384.jpg?fit=1051%2C647&ssl=1" 
            alt="LASUSTECH West Gate" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-primary/40"></div>
        </div>

        <div className="relative z-10 max-w-md text-primary-foreground animate-fade-in">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <FileText className="h-10 w-10 text-white" />
            </div>
            <span className="text-4xl font-black tracking-tighter">MEMO<span className="text-white/70">FLOW</span></span>
          </div>
          <h2 className="text-4xl font-bold mb-6 leading-tight">Empowering LASUSTECH's Professional Workflow</h2>
          <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
            Access the centralized hub for official document management, announcements, and departmental coordination.
          </p>
          <div className="flex items-center gap-4 text-sm font-medium text-white/60">
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" /> Secure Admin Access
            </span>
            <span className="h-4 w-px bg-white/20"></span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" /> Real-time Sync
            </span>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <FileText className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">MemoFlow</span>
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-1">Welcome back</h1>
          <p className="text-muted-foreground mb-8">Sign in as staff to access the dashboard</p>

          {error && (
            <Alert variant="destructive" className="mb-6 bg-red-50 border-red-200 text-red-800">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-md active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
            
            <div className="text-center mt-6">
              <p className="text-sm text-muted-foreground">
                Not a staff member? <a href="/" className="text-primary hover:underline font-medium">Return to public site</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
