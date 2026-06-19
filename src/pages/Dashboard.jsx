import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useAuthStore } from '../store/authStore'
import { useShipmentStore } from '../store/shipmentStore'
import { Badge, Card, Spinner, SectionLabel } from '../components/ui'

export default function Dashboard() {
  const { user }                       = useAuthStore()
  const { shipments, fetchShipments, loading } = useShipmentStore()
  const navigate                       = useNavigate()

  useEffect(() => { fetchShipments() }, [])

  const recent   = shipments.slice(0, 5)
  const active   = shipments.filter(s => !['delivered','failed'].includes(s.status))
  const delivered = shipments.filter(s => s.status === 'delivered')

  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '104px 24px 60px' }}>

        {/* Welcome */}
        <div style={{ marginBottom: 40 }}>
          <SectionLabel>Dashboard</SectionLabel>
          <h1 className="font-display" style={{ fontSize: 32, color: 'white', marginBottom: 6 }}>
            Welcome back, {user?.fullName?.split(' ')[0]} ⚡
          </h1>
          <p style={{ color: '#6B7A99', fontSize: 15 }}>Here's an overview of your Flash account</p>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 40 }}>
          {[
            { label: 'Active Shipments',    value: active.length,     icon: '🚚', color: '#2196F3' },
            { label: 'Delivered',           value: delivered.length,  icon: '✅', color: '#00C853' },
            { label: 'Total Shipments',     value: shipments.length,  icon: '📦', color: '#00C6FF' },
            { label: 'Account Type',        value: user?.accountType, icon: '👤', color: '#F5A623', isText: true },
          ].map(({ label, value, icon, color, isText }) => (
            <div key={label} style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.25)', borderRadius: 14, padding: '24px' }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div className="font-display" style={{ fontSize: isText ? 18 : 32, fontWeight: 700, color, textTransform: isText ? 'capitalize' : 'none' }}>{value}</div>
              <div style={{ fontSize: 13, color: '#6B7A99', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, marginBottom: 48 }}>
          {[
            { label: 'Book Shipment',    icon: '📦', path: '/book',    primary: true },
            { label: 'Track Package',    icon: '📡', path: '/track',   primary: false },
            { label: 'Shipment History', icon: '📋', path: '/history', primary: false },
            { label: 'B2B Portal',       icon: '🏭', path: '/b2b',     primary: false },
          ].map(({ label, icon, path, primary }) => (
            <button key={label} onClick={() => navigate(path)}
              style={{ background: primary ? 'linear-gradient(135deg,#1A6FD4,#00C6FF)' : '#112040', border: primary ? 'none' : '1px solid rgba(26,111,212,0.25)', borderRadius: 12, padding: '20px 16px', color: 'white', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center' }}
              onMouseEnter={e => !primary && (e.currentTarget.style.borderColor = '#00C6FF')}
              onMouseLeave={e => !primary && (e.currentTarget.style.borderColor = 'rgba(26,111,212,0.25)')}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              <div className="font-display" style={{ fontSize: 15, fontWeight: 600 }}>{label}</div>
            </button>
          ))}
        </div>

        {/* Recent shipments */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 className="font-display" style={{ fontSize: 22, color: 'white' }}>Recent Shipments</h2>
            <Link to="/history" style={{ fontSize: 14, color: '#1A6FD4', textDecoration: 'none' }}>View all →</Link>
          </div>

          {loading && <div style={{ textAlign: 'center', padding: 40 }}><Spinner /></div>}
          {!loading && recent.length === 0 && (
            <div style={{ background: '#112040', borderRadius: 14, padding: '48px', textAlign: 'center', border: '1px solid rgba(26,111,212,0.2)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📦</div>
              <h3 className="font-display" style={{ color: 'white', fontSize: 20, marginBottom: 8 }}>No shipments yet</h3>
              <p style={{ color: '#6B7A99', marginBottom: 24 }}>Book your first Flash shipment today</p>
              <button className="btn-primary" onClick={() => navigate('/book')}>Book Now ⚡</button>
            </div>
          )}

          {!loading && recent.map(s => (
            <div key={s._id} onClick={() => navigate(`/shipment/${s._id}`)}
              style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.2)', borderRadius: 12, padding: '20px 24px', marginBottom: 12, cursor: 'pointer', transition: 'all 0.2s', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,198,255,0.4)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,111,212,0.2)'}>
              <div>
                <div className="font-display" style={{ color: 'white', fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{s.trackingCode}</div>
                <div style={{ fontSize: 13, color: '#6B7A99' }}>{s.origin?.address?.split(',').slice(-2).join(',')} → {s.destination?.address?.split(',').slice(-2).join(',')}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Badge type={s.mode} />
                <Badge type={s.status} />
                <span style={{ fontSize: 13, color: '#6B7A99' }}>{s.eta ? new Date(s.eta).toLocaleDateString() : '—'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}
