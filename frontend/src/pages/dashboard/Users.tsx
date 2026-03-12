import { useState, useEffect } from "react";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { Plus, Pencil, Trash2, X, User, Check, ImagePlus, Loader2 } from "lucide-react";
import { api } from "@/services/api";

const PRESET_AVATARS = [
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
];

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isSupervisor = ["Dean", "HOD"].includes(currentUser.role);
  const isAdmin = ["Administrator", "ICT"].includes(currentUser.role);

  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    role: "Staff", 
    department: currentUser.role === "HOD" ? currentUser.department : "",
    faculty_id: currentUser.role === "Dean" ? currentUser.faculty_id : null,
    avatar_url: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);

  const loadUsers = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (err) {
      console.error('Failed to load users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUsers(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const payload = { 
        ...form, 
        department: currentUser.role === "HOD" ? currentUser.department : form.department,
        faculty_id: currentUser.role === "Dean" ? currentUser.faculty_id : form.faculty_id
      };
      
      if (isEditing && editId) {
        await api.updateUser(editId, payload);
      } else {
        await api.createUser(payload);
      }
      
      setShowForm(false);
      resetForm();
      await loadUsers();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({ 
      name: "", email: "", password: "", role: "Staff", 
      department: currentUser.role === "HOD" ? currentUser.department : "",
      faculty_id: currentUser.role === "Dean" ? currentUser.faculty_id : null,
      avatar_url: ""
    });
    setIsEditing(false);
    setEditId(null);
  };

  const handleEdit = (user: any) => {
    setForm({
      name: user.name,
      email: user.email,
      password: "", // Don't pre-fill password
      role: user.role,
      department: user.department || "",
      faculty_id: user.faculty_id,
      avatar_url: user.avatar_url || ""
    });
    setIsEditing(true);
    setEditId(user.id);
    setShowForm(true);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Optional: Validate file size (e.g., 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image file too large (max 5MB)");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const result = await api.uploadAvatar(formData);
      // Construct full URL if needed (backend returns /uploads/...)
      const fullUrl = result.url.startsWith('http') ? result.url : `http://localhost:5000${result.url}`;
      setForm({ ...form, avatar_url: fullUrl });
    } catch (err: any) {
      console.error('Upload failed:', err);
      setError("Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const { toast } = await import("sonner");
    toast("Delete this user?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await api.deleteUser(id);
            setUsers(users.filter((u: any) => u.id !== id));
            toast.success("User deleted");
          } catch (err: any) {
            toast.error(err.message);
          }
        },
      },
    });
  };

  const [selectedUser, setSelectedUser] = useState<any>(null);

  const columns = [
    {
      key: "name", header: "Name",
      render: (item: Record<string, unknown>) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">
            {(item.name as string).split(" ").map((n: string) => n[0]).join("")}
          </div>
          <span className="font-medium text-foreground">{String(item.name)}</span>
        </div>
      ),
    },
    { key: "email", header: "Email" },
    { key: "department", header: "Department" },
    {
      key: "role", header: "Role",
      render: (item: Record<string, unknown>) => {
        const r = item.role as string;
        return <StatusBadge variant={r === "Administrator" ? "destructive" : r === "Lecturer" ? "warning" : "default"}>{r}</StatusBadge>;
      },
    },
    {
      key: "created_at", header: "Joined",
      render: (item: Record<string, unknown>) => new Date(item.created_at as string).toLocaleDateString()
    },
    {
      key: "actions", header: "Actions",
      render: (item: Record<string, unknown>) => (
        <div className="flex items-center gap-2">
          {isAdmin && (
            <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id as number); }} className="p-1.5 rounded hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="animate-fade-in pb-10">
      <PageHeader title="User Management" description={isSupervisor ? `Manage users in your ${currentUser.role === 'Dean' ? 'Faculty' : 'Department'}` : "Manage system users and access"}>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
        >
          <Plus className="h-4 w-4" /> Add User
        </button>
      </PageHeader>

      {/* User Search & Stats Filter can go here in future */}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="h-48 rounded-2xl bg-card border border-border animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {users.map((u: any) => (
            <div 
              key={u.id} 
              onClick={() => setSelectedUser(u)}
              className="group bg-card rounded-2xl border border-border p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedUser(u); }}
                  className="p-1.5 rounded-lg bg-accent text-accent-foreground"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex flex-col items-center text-center">
                {u.avatar_url ? (
                  <img src={u.avatar_url} alt={u.name} className="h-16 w-16 rounded-2xl object-cover mb-4 border border-primary/10 group-hover:scale-105 transition-transform" />
                ) : (
                  <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-xl font-bold mb-4 border border-primary/10 group-hover:scale-105 transition-transform">
                    {u.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                )}
                <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">{u.name}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-1">{u.email}</p>
                
                <div className="flex flex-wrap justify-center gap-2 mt-auto">
                  <StatusBadge variant={u.role === "Administrator" ? "destructive" : u.role === "Lecturer" ? "warning" : "default"}>
                    {u.role}
                  </StatusBadge>
                </div>
                
                <div className="mt-4 pt-4 border-t border-border/50 w-full flex items-center justify-between text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                  <span>{u.department || 'No Dept'}</span>
                  <span>Joined {new Date(u.created_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-card rounded-3xl border border-border shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="h-32 bg-primary relative">
              <button 
                onClick={() => setSelectedUser(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-8 pb-8">
              <div className="relative -mt-12 mb-6">
                {selectedUser.avatar_url ? (
                  <img src={selectedUser.avatar_url} alt={selectedUser.name} className="h-24 w-24 rounded-3xl bg-card border-4 border-card shadow-xl object-cover" />
                ) : (
                  <div className="h-24 w-24 rounded-3xl bg-card border-4 border-card shadow-xl flex items-center justify-center text-primary text-3xl font-bold">
                    {selectedUser.name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                )}
              </div>

              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedUser.name}</h2>
                  <p className="text-muted-foreground">{selectedUser.email}</p>
                </div>
                <StatusBadge variant={selectedUser.role === "Administrator" ? "destructive" : selectedUser.role === "Lecturer" ? "warning" : "default"}>
                  {selectedUser.role}
                </StatusBadge>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-accent/50 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-1">Department</p>
                  <p className="text-sm font-semibold">{selectedUser.department || 'N/A'}</p>
                </div>
                <div className="p-4 rounded-2xl bg-accent/50 border border-border">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold mb-1">Join Date</p>
                  <p className="text-sm font-semibold">{new Date(selectedUser.created_at).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => { setSelectedUser(null); handleEdit(selectedUser); }} 
                  className="flex-1 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                >
                  <Pencil className="h-4 w-4" /> Edit Profile
                </button>
                {isAdmin && (
                  <button 
                    onClick={() => { handleDelete(selectedUser.id); setSelectedUser(null); }}
                    className="p-3 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add User Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm animate-in fade-in duration-200">
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border shadow-2xl p-8 w-full max-w-md space-y-4 animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-bold text-foreground">{isEditing ? "Edit User" : "Add New User"}</h2>
            {error && <p className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">{error}</p>}
            
            <div className="space-y-3">
              {/* Avatar Selection */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2">Profile Picture</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {PRESET_AVATARS.map((url) => (
                    <button 
                      key={url}
                      type="button"
                      onClick={() => setForm({ ...form, avatar_url: url })}
                      className={`h-10 w-10 rounded-lg border-2 transition-all overflow-hidden ${form.avatar_url === url ? 'border-primary scale-110 shadow-sm' : 'border-transparent hover:border-muted-foreground/30 opacity-70 hover:opacity-100'}`}
                    >
                      <img src={url} className="h-full w-full object-cover" />
                    </button>
                  ))}
                  
                  {/* Custom Upload Button */}
                  <label className={`h-10 w-10 rounded-lg border-2 border-dashed flex items-center justify-center cursor-pointer transition-all ${form.avatar_url && !PRESET_AVATARS.includes(form.avatar_url) ? 'border-primary bg-primary/5' : 'border-muted-foreground/30 hover:border-primary hover:bg-accent'}`}>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleFileChange}
                      disabled={uploading}
                    />
                    {uploading ? (
                      <Loader2 className="h-4 w-4 text-primary animate-spin" />
                    ) : (
                      <ImagePlus className={`h-4 w-4 ${form.avatar_url && !PRESET_AVATARS.includes(form.avatar_url) ? 'text-primary' : 'text-muted-foreground'}`} />
                    )}
                  </label>

                  <button 
                    type="button"
                    onClick={() => setForm({ ...form, avatar_url: "" })}
                    className={`h-10 w-10 rounded-lg border-2 flex items-center justify-center bg-accent transition-all ${!form.avatar_url ? 'border-primary' : 'border-transparent'}`}
                  >
                    <User className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
                {form.avatar_url && !PRESET_AVATARS.includes(form.avatar_url) && !uploading && (
                  <p className="text-[10px] text-primary font-medium mt-1 flex items-center gap-1">
                    <Check className="h-3 w-3" /> Custom image selected
                  </p>
                )}
              </div>

              {[
                { label: "Full Name", key: "name", type: "text", required: true },
                { label: "Email", key: "email", type: "email", required: true },
                { label: isEditing ? "New Password (optional)" : "Password", key: "password", type: "password", required: !isEditing },
              ].map(({ label, key, type, required }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">{label}</label>
                  <input 
                    type={type} 
                    value={(form as any)[key]} 
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    required={required} 
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow" 
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Department</label>
                <input 
                  type="text" 
                  value={form.department} 
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  disabled={currentUser.role === "HOD"}
                  placeholder={currentUser.role === "HOD" ? currentUser.department : "Enter department name"}
                  required 
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 disabled:opacity-50 transition-shadow" 
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">Role</label>
                <select 
                  value={form.role} 
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 transition-shadow"
                >
                  <option value="Staff">Staff</option>
                  <option value="Lecturer">Lecturer</option>
                  {isAdmin && (
                    <>
                      <option value="HOD">HOD</option>
                      <option value="Dean">Dean</option>
                      <option value="Administrator">Administrator</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1 px-4 py-2 rounded-lg border border-input text-sm font-medium text-muted-foreground hover:bg-accent transition-colors">Cancel</button>
              <button type="submit" disabled={submitting} className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors">
                {submitting ? (isEditing ? "Updating..." : "Creating...") : (isEditing ? "Update User" : "Create User")}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

