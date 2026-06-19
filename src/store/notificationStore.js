import { create } from 'zustand'
import api from '../services/api'

export const useNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,

  fetchNotifications: async () => {
    const { data } = await api.get('/notifications')
    set({
      notifications: data.notifications,
      unreadCount: data.notifications.filter(n => !n.read).length,
    })
  },

  markRead: async (id) => {
    await api.patch(`/notifications/${id}/read`)
    set(s => ({
      notifications: s.notifications.map(n => n._id === id ? { ...n, read: true } : n),
      unreadCount: Math.max(0, s.unreadCount - 1),
    }))
  },

  markAllRead: async () => {
    await api.patch('/notifications/read-all')
    set(s => ({
      notifications: s.notifications.map(n => ({ ...n, read: true })),
      unreadCount: 0,
    }))
  },

  addRealtime: (notification) => {
    set(s => ({
      notifications: [notification, ...s.notifications],
      unreadCount: s.unreadCount + 1,
    }))
  },
}))
