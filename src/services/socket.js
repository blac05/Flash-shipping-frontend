import { io } from 'socket.io-client'

let socket = null

export function connectSocket(token) {
  if (socket?.connected) return socket

  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
    auth: { token },
    transports: ['websocket'],
    reconnectionAttempts: 5,
    reconnectionDelay: 2000,
  })

  socket.on('connect', () => console.log('[Socket] Connected:', socket.id))
  socket.on('disconnect', reason => console.log('[Socket] Disconnected:', reason))
  socket.on('connect_error', err => console.error('[Socket] Error:', err.message))

  return socket
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export function joinTracking(trackingCode) {
  socket?.emit('join-tracking', trackingCode)
}

export function leaveTracking(trackingCode) {
  socket?.emit('leave-tracking', trackingCode)
}

export function onTrackingUpdate(cb) {
  socket?.on('tracking-update', cb)
  return () => socket?.off('tracking-update', cb)
}

export function onStatusChange(cb) {
  socket?.on('shipment-status-change', cb)
  return () => socket?.off('shipment-status-change', cb)
}

export function onCourierApproaching(cb) {
  socket?.on('courier-approaching', cb)
  return () => socket?.off('courier-approaching', cb)
}

export function onNotification(cb) {
  socket?.on('notification', cb)
  return () => socket?.off('notification', cb)
}

export function getSocket() { return socket }
