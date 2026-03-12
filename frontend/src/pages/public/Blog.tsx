import { ArrowRight, User, Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/services/api";

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.getBlogPosts().then(setPosts);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-16 text-center">
        <h1 className="text-4xl font-extrabold text-foreground mb-4">University Blog & Announcements</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Insights, stories, and general updates from across our campus community.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {posts.map((post) => (
          <article key={post.id} className="group bg-white rounded-3xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="aspect-video bg-muted relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20">
                <FileTextIcon className="h-20 w-20" />
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {post.date}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <User className="h-4 w-4" /> {post.author}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                {post.title}
              </h2>
              <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed">
                {post.preview}
              </p>
              <Link to="#" className="inline-flex items-center gap-2 font-bold text-primary group-hover:gap-3 transition-all">
                Read Full Article <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FileTextIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>
    </svg>
  );
}
