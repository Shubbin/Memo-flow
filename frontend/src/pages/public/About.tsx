import { ShieldCheck, Users, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/lasustech_campus.jpg" 
            alt="University Campus" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Advancing Campus <span className="text-secondary">Communication</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            MemoFlow is LASUSTECH's premier digital platform for secure, efficient, and transparent information management.
          </p>
        </div>
      </section>

      {/* Core Mission */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-sm font-bold border border-primary/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Our Vision
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Transforming how our university <br />
                <span className="text-primary italic">shares information.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Born out of the need for rapid digital transformation at Lagos State University of Science and Technology, 
                MemoFlow eliminates the bottlenecks of traditional paper-based communication. We provide a central, 
                trusted hub where authority meets accessibility.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {[
                  "Eliminates Physical Notice Boards",
                  "Secure Administrative Workflows",
                  "Instant Student Notifications",
                  "Searchable Communication Archive"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="font-medium text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="/images/lasustech_admin.jpg" alt="Innovation Hub" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-xl border border-border hidden sm:block max-w-[200px]">
                <p className="text-3xl font-bold text-primary mb-1">100%</p>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Digital Transformation for University Departments</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholder Benefits */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Empowering Every User</h2>
            <p className="text-primary-foreground/70 max-w-2xl mx-auto">Different tools tailored for the unique needs of our academic community.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group p-10 rounded-3xl bg-secondary/10 border border-secondary/20 hover:bg-secondary/20 transition-all duration-300">
              <div className="p-4 w-fit rounded-2xl bg-secondary/30 text-secondary-foreground mb-8 group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Departments</h3>
              <p className="text-primary-foreground/90 leading-relaxed mb-8">
                Streamline your administrative processes. Draft memos, route them for high-level approval, 
                and publish with a single click. Maintain a clear audit trail and ensure compliance with university standards.
              </p>
              <Link to="/login" className="inline-flex items-center gap-2 font-bold text-secondary-foreground hover:underline">
                Staff Portal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="group p-10 rounded-3xl bg-primary-foreground/10 border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300">
              <div className="p-4 w-fit rounded-2xl bg-primary-foreground/20 text-primary-foreground mb-8 group-hover:scale-110 transition-transform">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Students</h3>
              <p className="text-primary-foreground/90 leading-relaxed mb-8">
                Never miss an update. Access official memos from any device. Search through archives, 
                filter by department, and stay informed about exams, holidays, and campus events in real-time.
              </p>
              <Link to="/memos" className="inline-flex items-center gap-2 font-bold text-primary-foreground hover:underline">
                Public Feed <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Transparency */}
      <section className="py-24 bg-secondary/5 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Zap className="h-12 w-12 text-secondary mx-auto mb-8 animate-pulse" />
          <h2 className="text-3xl font-bold text-foreground mb-6">Built on Trust and Innovation</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            MemoFlow isn't just a software; it's a commitment to efficiency. By leveraging modern web technologies, 
            we ensure that official information is always accurate, always available, and always secure—keeping 
            LASUSTECH at the forefront of digital excellence.
          </p>
        </div>
      </section>
    </div>
  );
}
