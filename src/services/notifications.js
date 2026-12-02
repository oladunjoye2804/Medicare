const STORAGE_KEY = "motherNotifications";

export function readNotifications() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function saveNotifications(notifications) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications.slice(0, 50)));
}

export function addNotification({ title, message, link = "", type = "update" }) {
  const notifications = readNotifications();
  const next = [
    {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title,
      message,
      link,
      type,
      read: false,
      createdAt: new Date().toISOString(),
    },
    ...notifications,
  ];
  saveNotifications(next);
  window.dispatchEvent(new CustomEvent("mother-notifications-updated"));
  return next;
}

export function markNotificationRead(id) {
  return readNotifications().map((item) =>
    item.id === id ? { ...item, read: true } : item
  );
}

export function markAllNotificationsRead() {
  return readNotifications().map((item) => ({ ...item, read: true }));
}

export function deleteNotification(id) {
  return readNotifications().filter((item) => item.id !== id);
}
