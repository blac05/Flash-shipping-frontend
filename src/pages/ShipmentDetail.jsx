import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import DeliverySlider from '../components/shipment/DeliverySlider'
import { Badge, Spinner, SectionLabel, Card } from '../components/ui'
import { useShipmentStore } from '../store/shipmentStore'

export default function ShipmentDetail() {
  const { id }                              = useParams()
  const { activeShipment, fetchShipment, loading } = useShipmentStore()
  const navigate                            = useNavigate()

  useEffect(() => { fetchShipment(id) }, [id])

  const s = activeShipment
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: 'white' }
  const canConfirm = s?.status === 'out_for_delivery' && !s?.deliveryConfirmed

  if (loading) return (
    <div style={{ background: '#0A1628', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Navbar /><Spinner size={48} />
    </div>
  )

  if (!s) return null

  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '104px 24px 60px' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#6B7A99', cursor: 'pointer', fontSize: 14, marginBottom: 24 }}>← Back</button>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
          <div>
            <SectionLabel>Shipment Detail</SectionLabel>
            <h1 style={{ ...heading, fontSize: 32 }}>{s.trackingCode}</h1>
            <p style={{ color: '#6B7A99', fontSize: 14, marginTop: 4 }}>Booked {new Date(s.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Badge type={s.mode} /><Badge type={s.status} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
          {[
            { label: 'Origin',          value: s.origin?.address },
            { label: 'Destination',     value: s.destination?.address },
            { label: 'Cargo Type',      value: s.cargoType?.replace(/_/g,' ') },
            { label: 'Weight',          value: `${s.weight} kg` },
            { label: 'Declared Value',  value: s.declaredValue ? `$${s.declaredValue}` : '—' },
            { label: 'Total Cost',      value: s.pricing?.total ? `$${s.pricing.total.toFixed(2)}` : '—' },
            { label: 'Estimated Arrival', value: s.eta ? new Date(s.eta).toLocaleDateString() : '—' },
            { label: 'Shipment Type',   value: s.type },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.2)', borderRadius: 12, padding: '18px 20px' }}>
              <div style={{ fontSize: 11, color: '#6B7A99', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>{label}</div>
              <div style={{ color: 'white', fontSize: 15, fontWeight: 500, textTransform: 'capitalize' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Progress */}
        {(() => {
          const statuses = ['pending','picked_up','in_transit','at_hub','out_for_delivery','delivered']
          const idx = statuses.indexOf(s.status)
          return (
            <div style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.25)', borderRadius: 14, padding: 28, marginBottom: 24 }}>
              <h3 style={{ ...heading, fontSize: 18, marginBottom: 20 }}>Shipment Progress</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 12, left: '5%', right: '5%', height: 2, background: 'rgba(26,111,212,0.2)', zIndex: 0 }} />
                <div style={{ position: 'absolute', top: 12, left: '5%', width: `${Math.min(90, idx / (statuses.length-1) * 90)}%`, height: 2, background: 'linear-gradient(90deg,#1A6FD4,#00C6FF)', zIndex: 1, transition: 'width 1s ease' }} />
                {statuses.map((st, i) => (
                  <div key={st} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, gap: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: i <= idx ? 'linear-gradient(135deg,#1A6FD4,#00C6FF)' : '#0A1628', border: `2px solid ${i <= idx ? '#00C6FF' : 'rgba(26,111,212,0.3)'}`, transition: 'all 0.3s' }} />
                    <span style={{ fontSize: 10, color: i <= idx ? '#C8D6E5' : '#6B7A99', textAlign: 'center', textTransform: 'capitalize', maxWidth: 60 }}>{st.replace(/_/g,' ')}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })()}

        {/* Delivery confirmation */}
        {canConfirm && (
          <div style={{ background: '#112040', border: '1px solid rgba(0,198,255,0.4)', borderRadius: 14, padding: 28, marginBottom: 24 }}>
            <h3 style={{ ...heading, fontSize: 18, marginBottom: 6 }}>📦 Your package has arrived!</h3>
            <p style={{ color: '#6B7A99', fontSize: 14, marginBottom: 20 }}>Please confirm you've received your delivery before rating.</p>
            <DeliverySlider shipmentId={s._id} onConfirmed={() => fetchShipment(id)} />
          </div>
        )}

        {/* Rating (delivered, not yet rated) */}
        {s.status === 'delivered' && !s.rating?.score && s.deliveryConfirmed && (
          <div style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.25)', borderRadius: 14, padding: 28 }}>
            <h3 style={{ ...heading, fontSize: 18, marginBottom: 6 }}>Rate Your Experience</h3>
            <DeliverySlider shipmentId={s._id} onConfirmed={() => fetchShipment(id)} />
          </div>
        )}

        {s.rating?.score && (
          <div style={{ background: '#112040', border: '1px solid rgba(0,200,83,0.3)', borderRadius: 14, padding: 24 }}>
            <div style={{ fontSize: 12, color: '#6B7A99', marginBottom: 6 }}>Your Rating</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1,2,3,4,5].map(n => <span key={n} style={{ fontSize: 24, color: n <= s.rating.score ? '#F5A623' : '#2A3B55' }}>★</span>)}
            </div>
            {s.rating.comment && <p style={{ color: '#C8D6E5', marginTop: 8, fontSize: 14 }}>{s.rating.comment}</p>}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
