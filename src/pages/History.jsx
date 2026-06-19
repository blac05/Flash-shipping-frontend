// History.jsx
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Badge, Spinner, SectionLabel } from '../components/ui'
import { useShipmentStore } from '../store/shipmentStore'

export function History() {
  const { shipments, fetchShipments, loading } = useShipmentStore()
  const navigate = useNavigate()
  useEffect(() => { fetchShipments() }, [])
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700 }
  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>History</SectionLabel>
        <h1 style={{ ...heading, fontSize: 32, color: 'white', marginBottom: 32 }}>All Shipments</h1>
        {loading && <div style={{ textAlign: 'center', padding: 60 }}><Spinner /></div>}
        {!loading && shipments.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: '#6B7A99' }}>No shipments yet. <button className="btn-primary" onClick={() => navigate('/book')} style={{ marginLeft: 12 }}>Book one now</button></div>
        )}
        {shipments.map(s => (
          <div key={s._id} onClick={() => navigate(`/shipment/${s._id}`)}
            style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.2)', borderRadius: 12, padding: '20px 24px', marginBottom: 10, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, transition: 'border-color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,198,255,0.4)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,111,212,0.2)'}>
            <div>
              <div style={{ ...heading, color: 'white', fontSize: 16, marginBottom: 4 }}>{s.trackingCode}</div>
              <div style={{ fontSize: 13, color: '#6B7A99' }}>{s.origin?.address?.split(',')[0]} → {s.destination?.address?.split(',')[0]}</div>
              <div style={{ fontSize: 12, color: '#6B7A99', marginTop: 2 }}>{new Date(s.createdAt).toLocaleDateString()}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Badge type={s.mode} /><Badge type={s.status} />
              {s.pricing?.total && <span style={{ fontSize: 13, color: '#00C6FF', fontWeight: 600 }}>${s.pricing.total.toFixed(2)}</span>}
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  )
}

export default History


