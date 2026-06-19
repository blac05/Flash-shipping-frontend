import { create } from 'zustand'
import api from '../services/api'

export const useShipmentStore = create((set, get) => ({
  shipments: [],
  activeShipment: null,
  trackResult: null,
  loading: false,
  error: null,

  fetchShipments: async () => {
    set({ loading: true, error: null })
    try {
      const { data } = await api.get('/shipments')
      set({ shipments: data.shipments, loading: false })
    } catch (e) {
      set({ error: e.response?.data?.message || 'Failed to load shipments', loading: false })
    }
  },

  fetchShipment: async (id) => {
    set({ loading: true })
    try {
      const { data } = await api.get(`/shipments/${id}`)
      set({ activeShipment: data.shipment, loading: false })
      return data.shipment
    } catch (e) {
      set({ error: e.response?.data?.message, loading: false })
    }
  },

  createShipment: async (payload) => {
    const { data } = await api.post('/shipments', payload)
    set(s => ({ shipments: [data.shipment, ...s.shipments] }))
    return data.shipment
  },

  trackByCode: async (code) => {
    set({ loading: true, trackResult: null })
    try {
      const { data } = await api.get(`/shipments/track/${code}`)
      set({ trackResult: data.shipment, loading: false })
      return data.shipment
    } catch (e) {
      set({ trackResult: null, loading: false })
      throw e
    }
  },

  confirmDelivery: async (id) => {
    const { data } = await api.patch(`/shipments/${id}/confirm`)
    set(s => ({
      shipments: s.shipments.map(sh => sh._id === id ? data.shipment : sh),
      activeShipment: data.shipment,
    }))
    return data.shipment
  },

  rateShipment: async (id, score, comment) => {
    const { data } = await api.post(`/shipments/${id}/rate`, { score, comment })
    set(s => ({
      shipments: s.shipments.map(sh => sh._id === id ? data.shipment : sh),
      activeShipment: data.shipment,
    }))
  },

  getPriceQuote: async (payload) => {
    const { data } = await api.post('/pricing/calculate', payload)
    return data.quote
  },

  clearTrack: () => set({ trackResult: null }),
}))
