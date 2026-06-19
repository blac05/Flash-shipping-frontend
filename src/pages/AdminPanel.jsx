import { useEffect, useState } from 'react'
import Navbar from '../components/layout/Navbar'
import { Badge, SectionLabel, Spinner } from '../components/ui'
import api from '../services/api'

export default function AdminPanel() {
  const [stats, setStats]   = useState(null)
  const [shipments, setShipments] = useState([])
  const [tab, setTab]       = useState('shipments')
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: 'white' }

  useEffect(() => {
    api.get('/admin/stats').then(r => setStats(r.data)).catch(() => {})
    api.get('/admin/shipments').then(r => setShipments(r.data.shipments)).catch(() => {})
  }, [])

  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>Admin Panel</SectionLabel>
        <h1 style={{ ...heading, fontSize: 32, marginBottom: 32 }}>Fleet Command Center</h1>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 16, marginBottom: 40 }}>
          {[
            { label: 'Total Shipments', value: stats?.totalShipments ?? '—', color: '#00C6FF' },
            { label: 'Active',          value: stats?.active ?? '—',         color: '#2196F3' },
            { label: 'Delivered Today', value: stats?.deliveredToday ?? '—', color: '#00C853' },
            { label: 'Total Users',     value: stats?.totalUsers ?? '—',     color: '#F5A623' },
            { label: 'Revenue (USD)',   value: stats?.revenue ? `$${stats.revenue.toFixed(0)}` : '—', color: '#00C6FF' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.2)', borderRadius: 14, padding: 24 }}>
              <div style={{ ...heading, fontSize: 30, color }}>{value}</div>
              <div style={{ fontSize: 13, color: '#6B7A99', marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['shipments','users','couriers'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ background: tab === t ? 'linear-gradient(135deg,#1A6FD4,#00C6FF)' : 'transparent', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 8, padding: '9px 20px', color: 'white', fontSize: 14, cursor: 'pointer', textTransform: 'capitalize' }}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'shipments' && (
          <div>
            {shipments.map(s => (
              <div key={s._id} style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.18)', borderRadius: 12, padding: '16px 22px', marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ ...heading, fontSize: 15 }}>{s.trackingCode}</div>
                  <div style={{ fontSize: 12, color: '#6B7A99' }}>{s.origin?.address?.split(',')[0]} → {s.destination?.address?.split(',')[0]}</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Badge type={s.mode} /><Badge type={s.status} />
                  {s.pricing?.total && <span style={{ fontSize: 13, color: '#00C6FF' }}>${s.pricing.total.toFixed(2)}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab !== 'shipments' && (
          <div style={{ background: '#112040', borderRadius: 14, padding: 40, textAlign: 'center', color: '#6B7A99', border: '1px solid rgba(26,111,212,0.15)' }}>
            {tab.charAt(0).toUpperCase()+tab.slice(1)} management coming soon.
          </div>
        )}
      </div>
    </div>
  )
}
