import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Upload, Eye, EyeOff, Lock, Globe, Sparkles, FileText, Calendar as CalendarIcon, Loader2 } from "lucide-react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { toast } from "sonner";

const FORMAL_TEMPLATE = `
<div class="formal-memo-container" style="font-family: 'Times New Roman', serif; max-width: 800px; margin: auto; padding: 60px; background: white; color: #1a1a1b; line-height: 1.6;">
  <div style="text-align: center; margin-bottom: 40px; border-bottom: 3px double #333; padding-bottom: 20px;">
    <h1 style="margin: 0; letter-spacing: 1.5px; font-weight: 900; font-size: 2.2rem;">MEMORANDUM</h1>
  </div>
  
  <div style="margin-bottom: 30px;">
    <p style="margin: 8px 0;"><strong>TO:</strong> <span style="margin-left: 20px;">[Recipient Name/Department]</span></p>
    <p style="margin: 8px 0;"><strong>FROM:</strong> <span style="margin-left: 20px;">[Your Name/Department]</span></p>
    <p style="margin: 8px 0;"><strong>DATE:</strong> <span style="margin-left: 20px;">${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span></p>
    <p style="margin: 8px 0;"><strong>SUBJECT:</strong> <span style="margin-left: 20px;">[Subject of the Memo]</span></p>
  </div>

  <div style="min-height: 300px; padding-top: 20px;">
    <p>[Your message starts here describing the purpose of this memorandum...]</p>
  </div>
  
  <div style="margin-top: 60px; border-top: 1px solid #eee; padding-top: 20px; text-align: right; color: #666; font-size: 0.85rem; font-style: italic;">
    Generated via Memoflow Document System
  </div>
</div>
`;

export default function CreateMemoPage() {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [visibility, setVisibility] = useState("Internal");
  const [content, setContent] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'align': [] }],
      ['link', 'clean']
    ],
  }), []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleAiRefinement = async () => {
    if (!content || content.length < 20) {
      toast.error("Memoflow: Please write some content first for AI to refine.");
      return;
    }
    setAiLoading(true);
    try {
      const { api } = await import("@/services/api");
      const response = await api.chatWithAssistant(`Please refine the following memo content to be more professional and formal, while keeping the HTML structure. Content: ${content}`);
      setContent(response.message);
      toast.success("Memoflow: Content refined successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Memoflow: AI refinement failed.");
    } finally {
      setAiLoading(false);
    }
  };

  const applyTemplate = () => {
    toast("Apply formal template?", {
      description: "This will overwrite your current content.",
      action: {
        label: "Apply",
        onClick: () => {
          setContent(FORMAL_TEMPLATE);
          toast.success("Memoflow: Formal template applied.");
        }
      },
      cancel: {
        label: "Cancel",
        onClick: () => {}
      }
    });
  };

  const handleSendMemo = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("department", department);
    formData.append("priority", priority);
    formData.append("visibility", visibility);
    if (eventDate) formData.append("event_date", eventDate);
    files.forEach((file) => {
      formData.append("attachments", file);
    });

    try {
      const { api } = await import("@/services/api");
      await api.createMemo(formData);
      toast.success("Memoflow: Memo sent successfully!");
      // Optionally reset form
      setTitle("");
      setContent("");
      setFiles([]);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Memoflow: Failed to send memo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in max-w-4xl">
      <PageHeader title="Create Memo" description="Compose and send a new memo with rich formatting" />

      <div className="bg-card rounded-xl border border-border shadow-card p-6">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="block text-sm font-medium text-foreground mb-1.5">Memo Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter memo title"
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
              />
            </div>
            <div className="w-full sm:w-64">
              <label className="block text-sm font-medium text-foreground mb-1.5 flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" /> Event Date (Optional)
              </label>
              <input
                type="datetime-local"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
              >
                <option value="">Select department</option>
                <option>Computer Science</option>
                <option>Engineering</option>
                <option>Administration</option>
                <option>Academic Affairs</option>
                <option>Student Affairs</option>
                <option>Finance</option>
                <option>HR</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Priority</label>
              <div className="flex gap-2">
                {["Low", "Medium", "High"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${
                      priority === p
                        ? p === "High" ? "bg-red-500 text-white border-red-600 shadow-sm"
                        : p === "Medium" ? "bg-amber-500 text-white border-amber-600 shadow-sm"
                        : "bg-emerald-500 text-white border-emerald-600 shadow-sm"
                        : "border-input bg-background text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Visibility</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: "Draft", icon: EyeOff, color: "bg-slate-100 border-slate-300 text-slate-900" },
                { name: "Internal", icon: Lock, color: "bg-blue-100 border-blue-300 text-blue-900" },
                { name: "Public", icon: Globe, color: "bg-emerald-100 border-emerald-300 text-emerald-900" }
              ].map((v) => (
                <button
                  key={v.name}
                  type="button"
                  onClick={() => setVisibility(v.name as any)}
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition-all ${
                    visibility === v.name
                      ? `${v.color} shadow-sm font-bold`
                      : "border-input bg-background text-muted-foreground hover:bg-accent"
                  }`}
                >
                  <v.icon className="h-4 w-4" />
                  <span className="text-sm">{v.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-foreground">Memo Content</label>
              <div className="flex gap-2">
                <button 
                  type="button" 
                  onClick={applyTemplate}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-secondary/50 border border-border hover:bg-secondary transition-colors"
                >
                  <FileText className="h-3 w-3" /> Formal Template
                </button>
                <button 
                  type="button" 
                  onClick={handleAiRefinement}
                  disabled={aiLoading}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors disabled:opacity-50"
                >
                  {aiLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />} Polish with AI
                </button>
              </div>
            </div>
            <div className="quill-editor-container bg-muted/30 rounded-lg border border-input min-h-[500px] p-8 flex justify-center">
              <div className="formal-document-view shadow-2xl bg-white w-full max-w-[800px] min-h-[1000px] transition-all">
                <ReactQuill 
                  theme="snow" 
                  value={content} 
                  onChange={setContent}
                  modules={modules}
                  placeholder="Write your professional memo here..."
                  className="h-full quill-paper"
                />
              </div>
            </div>
          </div>

          <div className="pt-8">
            <label className="block text-sm font-medium text-foreground mb-1.5">File Attachments</label>
            <div className="border-2 border-dashed border-input rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer group relative">
              <input 
                type="file" 
                multiple 
                accept="image/*,.pdf,.doc,.docx"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2 group-hover:text-primary transition-colors" />
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {files.length > 0 ? `${files.length} files selected` : "Drag & drop files here, or click to browse"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">Images (JPG, PNG) or Documents (PDF, DOCX) up to 10MB</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button 
              onClick={handleSendMemo}
              disabled={loading}
              className="flex-1 py-3 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-md active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Memo"}
            </button>
            <button className="flex-1 py-3 border border-input rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-all">
              Save as Draft
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
