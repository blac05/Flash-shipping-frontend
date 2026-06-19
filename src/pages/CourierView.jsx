// CourierView.jsx
import { useEffect, useState } from 'react'
import Navbar from '../components/layout/Navbar'
import { useAuthStore } from '../store/authStore'
import { Badge, SectionLabel } from '../components/ui'
import api from '../services/api'
import toast from 'react-hot-toast'

export function CourierView() {
  const { user }                = useAuthStore()
  const [shipments, setShipments] = useState([])
  const [loading, setLoading]   = useState(true)
  const [status, setStatus]     = useState('available')
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: 'white' }

  useEffect(() => {
    api.get('/couriers/my-assignments').then(r => { setShipments(r.data.shipments); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const updateStatus = async s => {
    try {
      await api.patch('/couriers/status', { status: s })
      setStatus(s)
      toast.success(`Status updated to ${s}`)
    } catch { toast.error('Failed to update status') }
  }

  const markPickedUp  = id => api.patch(`/couriers/shipments/${id}/pickup`).then(() => toast.success('Marked as picked up!')).catch(() => toast.error('Failed'))
  const markDelivered = id => api.patch(`/couriers/shipments/${id}/delivered`).then(() => toast.success('Marked as delivered!')).catch(() => toast.error('Failed'))

  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>Courier Panel</SectionLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, flexWrap: 'wrap', gap: 12 }}>
          <h1 style={{ ...heading, fontSize: 30 }}>Welcome, {user?.fullName?.split(' ')[0]} 🛵</h1>
          <div style={{ display: 'flex', gap: 8 }}>
            {['available','on_duty','offline'].map(s => (
              <button key={s} onClick={() => updateStatus(s)} style={{ background: status === s ? 'linear-gradient(135deg,#1A6FD4,#00C6FF)' : 'transparent', border: '1px solid rgba(26,111,212,0.4)', borderRadius: 8, padding: '8px 16px', color: 'white', fontSize: 13, cursor: 'pointer', textTransform: 'capitalize' }}>
                {s.replace('_',' ')}
              </button>
            ))}
          </div>
        </div>

        <h2 style={{ ...heading, fontSize: 20, marginBottom: 16 }}>Assigned Deliveries</h2>
        {loading && <p style={{ color: '#6B7A99' }}>Loading assignments...</p>}
        {!loading && shipments.length === 0 && <div style={{ background: '#112040', borderRadius: 14, padding: 40, textAlign: 'center', color: '#6B7A99' }}>No assignments right now. Set status to "Available" to receive jobs.</div>}
        {shipments.map(s => (
          <div key={s._id} style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.2)', borderRadius: 12, padding: '20px 24px', marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ ...heading, fontSize: 17 }}>{s.trackingCode}</span>
              <Badge type={s.status} />
            </div>
            <div style={{ fontSize: 13, color: '#C8D6E5', marginBottom: 8 }}>📍 {s.origin?.address}</div>
            <div style={{ fontSize: 13, color: '#C8D6E5', marginBottom: 16 }}>🏁 {s.destination?.address}</div>
            <div style={{ display: 'flex', gap: 10 }}>
              {s.status === 'pending' && <button className="btn-primary" style={{ fontSize: 13, padding: '10px 20px' }} onClick={() => markPickedUp(s._id)}>Mark Picked Up</button>}
              {s.status === 'out_for_delivery' && <button className="btn-primary" style={{ fontSize: 13, padding: '10px 20px' }} onClick={() => markDelivered(s._id)}>Mark Delivered</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CourierView


