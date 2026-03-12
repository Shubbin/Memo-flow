import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, Download, CheckCircle2, Clock, Send, Eye, FileText, Building2, Calendar as CalendarIcon, Trash2, ShieldAlert } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";
import { toast } from "sonner";

export default function MemoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [memo, setMemo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      api.getMemoById(id).then(data => {
        setMemo(data);
        setLoading(false);
      }).catch(err => {
        console.error(err);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) return <div className="p-20 text-center text-muted-foreground">Loading memo...</div>;
  if (!memo) return <div className="p-20 text-center text-muted-foreground">Memo not found.</div>;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const API_BASE_URL = 'http://localhost:5000';

  const handleDelete = async () => {
    toast("Delete this memo?", {
      description: "This action cannot be undone.",
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await api.deleteMemo(memo.id);
            toast.success("Memoflow: Memo deleted successfully.");
            navigate(-1);
          } catch (err: any) {
            toast.error(err.message || "Memoflow: Failed to delete memo");
          }
        }
      }
    });
  };

  const handleRequestDeletion = async () => {
    toast("Send deletion request?", {
      description: "This will notify the author to remove the memo.",
      action: {
        label: "Send Request",
        onClick: async () => {
          try {
            await api.requestDeletion(memo.id);
            toast.success("Memoflow: Deletion request sent to the author.");
          } catch (err: any) {
            toast.error(err.message || "Memoflow: Failed to send request");
          }
        }
      }
    });
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAuthor = memo.author_id === user.id;
  const isAdmin = user.role === 'Administrator';
  const isSupervisorScope = (user.role === 'Dean' && memo.faculty_id === user.faculty_id) || 
                            (user.role === 'HOD' && memo.department === user.department);

  return (
    <div className="animate-fade-in max-w-4xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl font-bold text-foreground">{memo.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span>By: <strong className="text-foreground">{memo.author_name}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded-md">
                <Building2 className="h-3.5 w-3.5" /> {memo.department}
              </span>
              <span>•</span>
              <span>{formatDate(memo.created_at)}</span>
            </div>
            {memo.event_date && (
              <div className="mt-4 flex items-center gap-2 p-3 bg-primary/5 border border-primary/10 rounded-lg text-primary">
                <CalendarIcon className="h-5 w-5" />
                <div className="text-sm">
                  <span className="font-bold">Scheduled Event:</span> {new Date(memo.event_date).toLocaleString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge variant={memo.priority === "High" ? "destructive" : "default"}>{memo.priority}</StatusBadge>
            {(isAuthor || isAdmin || isSupervisorScope) && (
              <button 
                onClick={handleDelete}
                className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                title="Delete Memo"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <div className="bg-muted/30 rounded-xl p-4 md:p-8 mb-8 flex justify-center">
          <div className="formal-document-view shadow-md bg-white w-full max-w-[800px] transition-all">
            <div 
              className="prose prose-sm max-w-none text-foreground leading-relaxed ql-editor px-0 quill-paper"
              dangerouslySetInnerHTML={{ __html: memo.content }}
            />
          </div>
        </div>

        {/* Attachments */}
        {memo.attachments && memo.attachments.length > 0 && (
          <div className="mt-6 pt-6 border-t border-border">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" /> Attachments
            </h3>
            <div className="space-y-2">
              {memo.attachments.map((file: string, idx: number) => {
                const fileName = file.split('/').pop();
                return (
                  <div key={idx} className="flex items-center justify-between bg-muted/50 rounded-lg px-4 py-2.5 transition-colors hover:bg-muted/80">
                    <div className="flex items-center gap-2 truncate">
                      <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="text-sm text-foreground truncate" title={fileName}>{fileName}</span>
                    </div>
                    <a 
                      href={`${API_BASE_URL}${file}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-secondary hover:text-secondary/80 transition-colors p-1"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <button className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm">
            Acknowledge Receipt
          </button>
          
          {(isSupervisorScope && !isAuthor) && (
            <button 
              onClick={handleRequestDeletion}
              className="px-4 py-2.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-lg text-sm font-semibold hover:bg-amber-200 transition-colors flex items-center gap-2"
            >
              <ShieldAlert className="h-4 w-4" /> Request Deletion
            </button>
          )}
        </div>
      </div>

      {/* Static Timeline as placeholder for real activity log */}
      <div className="bg-card rounded-xl border border-border shadow-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Memo Activity Timeline</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-full bg-emerald-100 text-emerald-600">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Memo Created</p>
              <p className="text-xs text-muted-foreground">{formatDate(memo.created_at)}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-1.5 rounded-full bg-blue-100 text-blue-600">
              <Send className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Memo Distributed</p>
              <p className="text-xs text-muted-foreground">{memo.visibility} Visibility</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
