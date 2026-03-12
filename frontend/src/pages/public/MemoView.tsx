import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { ArrowLeft, Calendar, User, Building2, Download, FileText } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

export default function MemoView() {
  const { id } = useParams();
  const [memo, setMemo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      api.getMemoById(id).then(data => {
        setMemo(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="p-20 text-center">Loading memo...</div>;
  if (!memo) return <div className="p-20 text-center">Memo not found.</div>;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const API_BASE_URL = 'http://localhost:5000';

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/memos" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Memos
      </Link>

      <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm">
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/5 text-primary flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5" /> {memo.department}
            </span>
            <StatusBadge status={memo.priority}>{memo.priority} Priority</StatusBadge>
            <span className="text-sm text-muted-foreground flex items-center gap-1.5 ml-auto">
              <Calendar className="h-4 w-4" /> {formatDate(memo.created_at)}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4 leading-tight">
            {memo.title}
          </h1>

          {memo.event_date && (
            <div className="mb-6 flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/20 animate-pulse-slow">
              <div className="h-14 w-14 rounded-xl bg-primary text-white flex flex-col items-center justify-center shadow-lg">
                <span className="text-xs font-bold uppercase">{new Date(memo.event_date).toLocaleString('en-US', { month: 'short' })}</span>
                <span className="text-2xl font-black leading-none">{new Date(memo.event_date).getDate()}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Upcoming Event</p>
                <p className="text-lg font-bold text-foreground">
                  {new Date(memo.event_date).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(memo.event_date).getFullYear()}
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-secondary/50 border border-border">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold uppercase shadow-sm">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">
                {memo.department} Administration
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                Official Department Memo
              </p>
            </div>
          </div>
        </header>

        <div className="bg-muted/30 rounded-2xl p-4 md:p-12 mb-12 flex justify-center">
          <div className="formal-document-view shadow-xl bg-white w-full max-w-[800px] transition-all">
            <div 
              className="prose prose-blue max-w-none ql-editor px-0 text-lg text-foreground leading-relaxed quill-paper"
              dangerouslySetInnerHTML={{ __html: memo.content }}
            />
          </div>
        </div>

        {memo.attachments && memo.attachments.length > 0 && (
          <section className="border-t border-border pt-10">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Attachments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {memo.attachments.map((file: string, idx: number) => {
                const fileName = file.split('/').pop() || '';
                const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(fileName);
                
                if (isImage) {
                  return (
                    <div key={idx} className="group relative rounded-2xl overflow-hidden border border-border bg-muted/20 shadow-sm hover:shadow-md transition-all">
                      <img 
                        src={`${API_BASE_URL}${file}`} 
                        alt={fileName} 
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <a 
                          href={`${API_BASE_URL}${file}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
                          title="Download Image"
                        >
                          <Download className="h-5 w-5" />
                        </a>
                      </div>
                      <div className="p-3 bg-card border-t border-border">
                        <p className="text-xs font-medium text-foreground truncate" title={fileName}>{fileName}</p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-border bg-background hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3 truncate">
                      <FileText className="h-5 w-5 text-muted-foreground shrink-0" />
                      <span className="text-sm font-medium truncate" title={fileName}>{fileName}</span>
                    </div>
                    <a 
                      href={`${API_BASE_URL}${file}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-primary/5 text-primary transition-colors"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
