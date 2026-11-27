/**
 * useNotifications — React hook for the Suriix notification command service.
 * Supports LIMIT 20 pagination and realtime live updates.
 */

import { useEffect, useState, useCallback } from 'react';
import { notification, NotificationRecord } from '@/lib/notifications';
import { appCache } from '@/lib/cache';

const DEFAULT_PAGE_SIZE = 20;

export function useNotifications(user_id: string | null | undefined, role?: string) {
  const cacheKey = `notifs_${user_id}_${role || 'all'}`;
  const [notifications, setNotifications] = useState<NotificationRecord[]>(() => {
    if (!user_id) return [];
    return appCache.get<NotificationRecord[]>(cacheKey) || [];
  });
  const [loading, setLoading] = useState(() => {
    if (!user_id) return false;
    return !appCache.get<NotificationRecord[]>(cacheKey);
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Initial fetch on user_id or role change
  useEffect(() => {
    if (!user_id) {
      setLoading(false);
      return;
    }

    let active = true;

    const load = async () => {
      // If we didn't have cached data, show loading
      if (!appCache.get(cacheKey)) {
        setLoading(true);
      }
      setPage(1);
      const data = await notification.fetchForUser(user_id, role, 1, DEFAULT_PAGE_SIZE);
      if (active) {
        setNotifications(data);
        setHasMore(data.length === DEFAULT_PAGE_SIZE);
        appCache.set(cacheKey, data, 3 * 60 * 1000, true);
      }
      setLoading(false);
    };

    load();

    // Realtime subscription for incoming items
    notification.subscribe({
      user_id: user_id || 'anonymous',
      role,
      onNew: (incoming) => {
        if (active) {
          setNotifications((prev) => [incoming, ...prev]);
        }
      },
    });

    return () => {
      active = false;
      notification.unsubscribe({ user_id: user_id || 'anonymous', role });
    };
  }, [user_id, role]);

  // Load next page (LIMIT 20)
  const loadMore = useCallback(async () => {
    if (!user_id || loadingMore || !hasMore) return;

    setLoadingMore(true);
    const nextPage = page + 1;
    const nextData = await notification.fetchForUser(user_id, role, nextPage, DEFAULT_PAGE_SIZE);

    setNotifications((prev) => [...prev, ...nextData]);
    setPage(nextPage);
    setHasMore(nextData.length === DEFAULT_PAGE_SIZE);
    setLoadingMore(false);
  }, [user_id, role, page, loadingMore, hasMore]);

  const unread = notifications.filter((n) => !n.is_read).length;

  const markAsRead = useCallback(async (notification_id: string) => {
    await notification.markAsRead({ notification_id });
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification_id ? { ...n, is_read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(async () => {
    if (!user_id) return;
    await notification.markAllAsRead({ user_id });
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
  }, [user_id]);

  const remove = useCallback(async (notification_id: string) => {
    await notification.delete({ notification_id });
    setNotifications((prev) => prev.filter((n) => n.id !== notification_id));
  }, []);

  const clearAll = useCallback(async () => {
    if (!user_id) return;
    await notification.clearUser({ user_id });
    setNotifications([]);
  }, [user_id]);

  return {
    notifications,
    unread,
    loading,
    loadingMore,
    hasMore,
    loadMore,
    markAsRead,
    markAllAsRead,
    remove,
    clearAll,
  };
}
