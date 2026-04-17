import { useLocation, Link } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import type { MessagingRole } from '../../types/messaging';

function viewerRoleFromPath(pathname: string): MessagingRole {
  if (pathname.includes('/company/')) return 'company';
  if (pathname.includes('/institution/')) return 'institution';
  return 'student';
}

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export default function Notifications() {
  const location = useLocation();
  const role = viewerRoleFromPath(location.pathname);
  const { getVisibleNotifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const items = [...getVisibleNotifications(role)].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Bell className="h-7 w-7 text-primary-600" />
            Notifications
          </h1>
          <p className="text-slate-600 mt-1">
            In-app alerts for applications, partnerships, and status changes (persists in this browser).
          </p>
        </div>
        {unread > 0 && (
          <Button variant="outline" size="sm" onClick={() => markAllNotificationsRead(role)} className="shrink-0">
            <CheckCheck className="h-4 w-4 mr-2" />
            Mark all read
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <Card>
          <CardContent className="p-10 text-center text-slate-500">
            No notifications yet. Apply to a role, submit a partnership request, or update an applicant to see
            activity here.
          </CardContent>
        </Card>
      ) : (
        <ul className="space-y-3">
          {items.map((n) => (
            <li key={n.id}>
              <Card className={n.read ? 'opacity-80' : 'border-primary-200 shadow-sm'}>
                <CardContent className="p-4">
                  <div className="flex justify-between gap-3 items-start">
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900">{n.title}</p>
                      <p className="text-sm text-slate-600 mt-1">{n.body}</p>
                      <p className="text-xs text-slate-400 mt-2">{formatWhen(n.createdAt)}</p>
                    </div>
                    <div className="flex flex-col gap-2 shrink-0 items-end">
                      {!n.read && (
                        <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                          New
                        </span>
                      )}
                      {n.link ? (
                        <Link
                          to={n.link}
                          onClick={() => markNotificationRead(n.id)}
                          className="text-sm font-medium text-primary-600 hover:text-primary-700"
                        >
                          Open
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className="text-sm font-medium text-slate-600 hover:text-slate-900"
                        >
                          Dismiss
                        </button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
