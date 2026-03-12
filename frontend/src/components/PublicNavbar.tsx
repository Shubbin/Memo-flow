import { Link } from "react-router-dom";
import { Menu, X, FileText } from "lucide-react";
import { useState } from "react";

export function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <img src="/lasustech_logo.png" alt="LASUSTECH Logo" className="h-10 w-auto" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground leading-tight">MemoFlow</span>
                <span className="text-[10px] uppercase tracking-widest text-primary font-bold">LASUSTECH Edition</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</Link>
            <Link to="/memos" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Memos</Link>
            <Link to="/blog" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Blog</Link>
            <Link to="/login" className="px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-all shadow-sm">
              Staff Login
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-muted-foreground hover:text-primary"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-b border-border animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary rounded-md">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary rounded-md">About</Link>
            <Link to="/memos" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary rounded-md">Memos</Link>
            <Link to="/blog" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-primary rounded-md">Blog</Link>
            <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-primary font-bold">Staff Login</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
