import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-4xl font-extrabold text-foreground mb-6">Get in Touch</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Have questions about the Electronic Memo System? We're here to help students and staff navigate the platform.
          </p>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="h-12 w-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Email Support</h3>
                <p className="text-muted-foreground">support@memoflow.edu</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="h-12 w-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Phone</h3>
                <p className="text-muted-foreground">+1 (555) 000-0000</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="h-12 w-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Office</h3>
                <p className="text-muted-foreground">Student Affairs Center, Building 4<br />Main Campus University</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl border border-border shadow-xl">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-input focus:ring-2 focus:ring-primary/20 outline-none" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-input focus:ring-2 focus:ring-primary/20 outline-none" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Subject</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-input focus:ring-2 focus:ring-primary/20 outline-none" placeholder="How can we help?" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-input focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Your message here..."></textarea>
            </div>
            <button className="w-full py-4 px-6 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
              Send Message <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
