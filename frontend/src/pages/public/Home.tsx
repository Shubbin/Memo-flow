import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Bell, Users, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

export default function Home() {
  const [latestMemos, setLatestMemos] = useState([]);

  useEffect(() => {
    api.getMemos().then(data => setLatestMemos(data.slice(0, 3)));
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground mb-6">
                Electronic Memo <span className="text-primary">Management System</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10">
                A centralized platform for LASUSTECH departments to publish official memos and announcements. Stay informed with instant updates.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/memos" className="px-8 py-3 text-base font-semibold text-primary-foreground bg-primary rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 flex items-center gap-2">
                  View Memos <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/login" className="px-8 py-3 text-base font-semibold text-foreground bg-card border border-border rounded-xl hover:bg-accent transition-all shadow-sm">
                  Staff Login
                </Link>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl">
                <img 
                  src="/images/lasustech_gate.jpg" 
                  alt="LASUSTECH Entrance" 
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-medium text-sm">LASUSTECH Main Gate - Ikorodu Campus</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-3xl"></div>
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Latest Announcements</h2>
              <p className="text-muted-foreground">Stay updated with the most recent official communications.</p>
            </div>
            <Link to="/memos" className="text-primary font-semibold hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestMemos.map((memo) => (
              <div key={memo.id} className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 rounded-full">
                    {memo.department}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(memo.created_at).toLocaleString("en-GB", { 
                      day: "numeric", 
                      month: "short", 
                      hour: "2-digit", 
                      minute: "2-digit" 
                    })}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {memo.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                  {memo.preview}
                </p>
                <Link to={`/memos/${memo.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all">
                  Read More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Faculties</h2>
            <p className="text-muted-foreground">The administrative structure of the Lagos State University of Science and Technology.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Engineering & Technology", img: "/images/lasustech_admin.jpg" },
              { name: "Basic Sciences", img: "/images/lasustech_library.jpg" },
              { name: "Applied Social Sciences", img: "/images/lasustech_campus.jpg" }
            ].map((faculty, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg hover:shadow-2xl transition-all duration-500 border border-border">
                <img src={faculty.img} alt={faculty.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white">{faculty.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-blue-50 text-blue-600 mb-6">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Transparent Communication</h3>
              <p className="text-muted-foreground">Every memo is published officially by verified department heads, ensuring authenticity.</p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-amber-50 text-amber-600 mb-6">
                <Bell className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Announcements</h3>
              <p className="text-muted-foreground">Get real-time updates on examinations, events, and important university news.</p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-green-50 text-green-600 mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Department Collaboration</h3>
              <p className="text-muted-foreground">Memos flow seamlessly from departments to students through an organized workflow.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
