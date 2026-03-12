import { PageHeader } from "@/components/PageHeader";
import { 
  Search, 
  BookOpen, 
  MessageCircle, 
  ShieldCheck, 
  HelpCircle, 
  ChevronRight, 
  ExternalLink,
  Mail,
  Phone,
  Monitor
} from "lucide-react";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "How do I send a formal memo?",
    answer: "Navigate to 'Create Memo' in the sidebar, select the 'Formal' template, fill in the recipient details, and use the rich text editor to compose your message. Don't forget to set the visibility and priority before sending."
  },
  {
    question: "Who can see my memos?",
    answer: "Memos marked as 'Public' can be seen by everyone on the public landing page. 'Internal' memos are only visible to staff within your department or faculty."
  },
  {
    question: "How do I archive an old memo?",
    answer: "Go to your 'Inbox' or 'Sent Memos', click on the memo, and use the 'Archive' button in the detail view. You can always retrieve it later from the 'Archive' tab."
  },
  {
    question: "Can I edit a memo after sending?",
    answer: "For record integrity, sent memos cannot be edited. However, you can delete a memo if you have the necessary permissions (e.g., as the author or a supervisor) and create a new one."
  }
];

export default function HelpSupportPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="animate-fade-in max-w-5xl">
      <PageHeader 
        title="Help & Support" 
        description="Find answers, tutorials, and contact our ICT helpdesk." 
      />

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search for help articles, FAQs..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border bg-card text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Quick Links */}
        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-lg mb-2">Getting Started</h3>
          <p className="text-sm text-muted-foreground mb-4">New to MemoFlow? Learn the basics of sending and managing memos.</p>
          <button className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
            View Tutorials <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center text-success mb-4">
            <MessageCircle className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-lg mb-2">Direct Support</h3>
          <p className="text-sm text-muted-foreground mb-4">Need technical assistance? Chat with our ICT support team during work hours.</p>
          <button className="text-sm font-bold text-success flex items-center gap-1 hover:underline">
            Open Support Ticket <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="h-12 w-12 rounded-xl bg-warning/10 flex items-center justify-center text-warning mb-4">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-bold text-lg mb-2">Privacy & Security</h3>
          <p className="text-sm text-muted-foreground mb-4">Learn about how we handle memo confidentiality and data protection.</p>
          <button className="text-sm font-bold text-warning flex items-center gap-1 hover:underline">
            Security Policy <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* FAQs */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
            <HelpCircle className="h-5 w-5 text-primary" /> Frequently Asked Questions
          </h2>
          {FAQ_ITEMS.map((item, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-5">
              <h4 className="font-bold text-foreground mb-2">{item.question}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Support Sidebar */}
        <div className="space-y-6">
          <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
            <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-4">Contact ICT Center</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-background flex items-center justify-center text-muted-foreground">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email Address</p>
                  <p className="text-sm font-medium">ict.support@lasustech.edu.ng</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-background flex items-center justify-center text-muted-foreground">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Hotline</p>
                  <p className="text-sm font-medium">+234 (0) 800 123 4567</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-background flex items-center justify-center text-muted-foreground">
                  <Monitor className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ICT Hub Location</p>
                  <p className="text-sm font-medium">Academic Building, 2nd Floor</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">System Status</h3>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm font-medium">All systems operational</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Updated 5m ago</span>
            </div>
            <button className="w-full py-2 px-4 rounded-xl border border-border text-xs font-bold hover:bg-accent transition-colors flex items-center justify-center gap-2">
              Status Page <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
