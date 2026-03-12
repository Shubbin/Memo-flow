import { useState, useEffect } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    try {
      const data = await api.getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadNotifications(); }, []);

  const handleMarkRead = async (id: number) => {
    try {
      await api.markNotificationRead(id);
      setNotifications(notifications.map((n: any) => n.id === id ? { ...n, is_read: 1 } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.markAllNotificationsRead();
      setNotifications(notifications.map((n: any) => ({ ...n, is_read: 1 })));
    } catch (err) {
      console.error(err);
    }
  };

  const typeColors: Record<string, string> = {
    info: "border-primary/30 bg-primary/5",
    warning: "border-warning/30 bg-warning/5",
    success: "border-success/30 bg-success/5",
    error: "border-destructive/30 bg-destructive/5",
  };

  const unreadCount = notifications.filter((n: any) => !n.is_read).length;

  return (
    <div className="animate-fade-in">
      <PageHeader title="Notifications" description="Your recent alerts and messages">
        {unreadCount > 0 && (
          <button onClick={handleMarkAllRead} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input text-sm font-medium text-muted-foreground hover:bg-accent transition-colors">
            <CheckCheck className="h-4 w-4" />
            Mark all as read ({unreadCount})
          </button>
        )}
      </PageHeader>

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading notifications...</div>
      ) : notifications.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          <Bell className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p>No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n: any) => (
            <div
              key={n.id}
              className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${typeColors[n.type] || typeColors.info} ${!n.is_read ? "shadow-sm" : "opacity-60"}`}
              onClick={() => !n.is_read && handleMarkRead(n.id)}
            >
              <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${n.is_read ? "bg-muted-foreground/30" : "bg-primary"}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(n.created_at).toLocaleString()}</p>
              </div>
              {!n.is_read && (
                <span className="text-xs text-primary font-medium shrink-0">Mark read</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
