import { useState, useEffect, useCallback } from "react";
import { fetchNotifications } from "../apis/notifications";

// Priority Weight
const PRIORITY_WEIGHT = {
  placement: 3,
  result: 2,
  event: 1,
};

export function useNotifications(filterType = "", page = 1, topN = 10) {
  const [notifications, setNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const calculatePriority = (notification) => {
    const weight = PRIORITY_WEIGHT[notification.type] || 1;

    const createdTime = new Date(
      notification.createdAt ?? notification.timestamp ?? Date.now()
    ).getTime();

    const ageHours = (Date.now() - createdTime) / (1000 * 60 * 60);

    const recency = Math.max(0, 24 - ageHours);

    return weight * 100 + recency;
  };

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchNotifications(filterType, page);

      const list = data.notifications || [];

      const scored = list.map((item) => ({
        ...item,
        priorityScore: calculatePriority(item),
      }));

      // Sort by priority (high → low)
      scored.sort((a, b) => b.priorityScore - a.priorityScore);

      setNotifications(scored);

      // Top N notifications
      setPriorityNotifications(scored.slice(0, topN));

      setTotal(data.total || scored.length);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message || "Unable to fetch notifications");
    } finally {
      setLoading(false);
    }
  }, [filterType, page, topN]);
useEffect(() => {
  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchNotifications(filterType, page);

      const list = data.notifications || [];

      const scored = list.map((item) => ({
        ...item,
        priorityScore: calculatePriority(item),
      }));

      scored.sort((a, b) => b.priorityScore - a.priorityScore);

      setNotifications(scored);
      setPriorityNotifications(scored.slice(0, topN));

      setTotal(data.total || scored.length);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message || "Unable to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  loadNotifications();
}, [filterType, page, topN]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );

    setPriorityNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  return {
    notifications,
    priorityNotifications,
    total,
    totalPages,
    loading,
    error,
    markAsRead,
    refresh: loadNotifications,
  };
}