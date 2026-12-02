import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCheck, Trash2, Filter } from "lucide-react";
import toast from "react-hot-toast";
import { useDoctor } from "../../../contexts/DoctorContext";
import { getFirebaseErrorMessage } from "../../../services/firebaseAuth";

export default function DoctorNotifications() {
  const navigate = useNavigate();
  const { notifications, markNotificationRead, markAllNotificationsRead, deleteNotification } = useDoctor();
  const [filter, setFilter] = useState("all");

  const markAllRead = async () => {
    try {
      await markAllNotificationsRead();
      toast.success("All notifications marked as read.");
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    }
  };

  const markRead = async (notificationId) => {
    try {
      await markNotificationRead(notificationId);
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    }
  };

  const openNotification = async (item) => {
    try {
      await markNotificationRead(item.id);
      if (item.link) navigate(item.link);
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    }
  };

  const removeNotification = async (notificationId) => {
    try {
      await deleteNotification(notificationId);
      toast.success("Notification deleted.");
    } catch (error) {
      toast.error(getFirebaseErrorMessage(error));
    }
  };

  const filtered = notifications.filter((item) =>
    filter === "all" ? true : filter === "unread" ? !item.isRead : item.isRead
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-emerald-600">Updates</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">Notifications</h1>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 px-4 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-50"
        >
          <CheckCheck size={17} /> Mark all read
        </button>
      </div>

      <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <Filter size={17} className="text-slate-400" />
          <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none">
            <option value="all">All notifications</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400"><Bell size={25} /></div>
            <h2 className="mt-4 font-semibold text-slate-700">No notifications found</h2>
            <p className="mt-2 text-sm text-slate-400">This filter does not contain any updates.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <div key={item.id} className={`flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between ${item.isRead ? "" : "rounded-xl bg-emerald-50/60 px-3"}`}>
                <button
                  type="button"
                  onClick={() => openNotification(item)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-slate-800">{item.title}</p>
                    {!item.isRead && <span className="h-2 w-2 rounded-full bg-emerald-500" />}
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{item.message}</p>
                  <p className="mt-2 text-xs text-slate-400">{new Date(item.date).toLocaleString()}</p>
                </button>
                <div className="flex shrink-0 gap-2">
                  {!item.isRead && (
                    <button type="button" onClick={() => markRead(item.id)} className="rounded-lg border border-slate-200 p-2 text-emerald-600 hover:bg-white" aria-label="Mark notification read">
                      <CheckCheck size={16} />
                    </button>
                  )}
                  <button type="button" onClick={() => removeNotification(item.id)} className="rounded-lg border border-slate-200 p-2 text-red-500 hover:bg-white" aria-label="Delete notification">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
