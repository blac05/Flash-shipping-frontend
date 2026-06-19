import { useState } from 'react'
import { useShipmentStore } from '../../store/shipmentStore'
import { Badge, Spinner, Input, Button } from '../ui'

export default function TrackingWidget({ initialCode = '' }) {
  const [code, setCode]   = useState(initialCode)
  const { trackByCode, trackResult, loading, clearTrack } = useShipmentStore()
  const [error, setError] = useState('')

  const handleTrack = async () => {
    if (!code.trim()) { setError('Enter a tracking code'); return }
    setError('')
    try {
      await trackByCode(code.trim().toUpperCase())
    } catch {
      setError('No shipment found for that code. Please check and try again.')
    }
  }

  const progress = trackResult
    ? { pending: 5, picked_up: 20, in_transit: 55, at_hub: 70, out_for_delivery: 90, delivered: 100 }[trackResult.status] ?? 50
    : 0

  return (
    <div style={{ background: '#112040', borderRadius: 16, padding: '2rem', border: '1px solid rgba(26,111,212,0.35)', maxWidth: 700, margin: '0 auto' }}>
      <h3 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 6 }}>Track Your Shipment</h3>
      <p style={{ color: '#6B7A99', fontSize: 13, marginBottom: 24 }}>Enter your secret tracking code provided at booking</p>

      <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
        <input
          value={code}
          onChange={e => { setCode(e.target.value); setError('') }}
          onKeyDown={e => e.key === 'Enter' && handleTrack()}
          placeholder="e.g. FLS-2026-XA9F3K"
          className="input-field"
          style={{ flex: 1 }}
        />
        <Button onClick={handleTrack} loading={loading} style={{ whiteSpace: 'nowrap' }}>
          Track ⚡
        </Button>
      </div>
      {error && <p style={{ color: '#FF3B30', fontSize: 13, marginBottom: 16 }}>⚠ {error}</p>}

      {loading && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#00C6FF' }}>
          <Spinner size={32} />
          <p style={{ marginTop: 12, fontSize: 14 }}>Scanning global network...</p>
        </div>
      )}

      {trackResult && !loading && (
        <div style={{ animation: 'fadeUp 0.4s ease', marginTop: 24 }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontSize: 12, color: '#6B7A99', marginBottom: 4 }}>Tracking Code</div>
              <div className="font-display" style={{ fontSize: 22, color: 'white', fontWeight: 700 }}>{trackResult.trackingCode}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Badge type={trackResult.status} />
              <div style={{ fontSize: 12, color: '#6B7A99', marginTop: 6 }}>{trackResult.mode?.toUpperCase()} · {trackResult.cargoType?.replace(/_/g,' ')}</div>
            </div>
          </div>

          {/* Route */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: '#6B7A99', textTransform: 'uppercase', letterSpacing: 1 }}>Origin</div>
              <div style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>{trackResult.origin?.address}</div>
            </div>
            <div style={{ color: '#00C6FF', fontSize: 22 }}>→</div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ fontSize: 11, color: '#6B7A99', textTransform: 'uppercase', letterSpacing: 1 }}>Destination</div>
              <div style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>{trackResult.destination?.address}</div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: 6 }}>
            <div style={{ background: '#0A1628', borderRadius: 999, height: 10, overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg,#1A6FD4,#00C6FF)', borderRadius: 999, transition: 'width 1.2s ease' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6B7A99', marginTop: 6 }}>
              <span>{trackResult.origin?.address?.split(',')[0]}</span>
              <span style={{ color: '#00C6FF', fontWeight: 600 }}>{progress}% complete</span>
              <span>{trackResult.destination?.address?.split(',')[0]}</span>
            </div>
          </div>

          {/* Stops */}
          {trackResult.stops?.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(26,111,212,0.2)', paddingTop: 16, marginTop: 16 }}>
              <div style={{ fontSize: 11, color: '#6B7A99', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Route Stops</div>
              {trackResult.stops.map((stop, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: stop.arrivedAt ? '#00C6FF' : '#0A1628', border: '2px solid #1A6FD4', flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: stop.arrivedAt ? 'white' : '#6B7A99', flex: 1 }}>{stop.name}</span>
                  {stop.arrivedAt && <span style={{ fontSize: 11, color: '#6B7A99' }}>{new Date(stop.arrivedAt).toLocaleDateString()}</span>}
                </div>
              ))}
            </div>
          )}

          {/* ETA */}
          <div style={{ marginTop: 16, padding: '14px 18px', background: 'rgba(26,111,212,0.1)', borderRadius: 10, border: '1px solid rgba(26,111,212,0.25)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: '#6B7A99' }}>Estimated Arrival</span>
            <span className="font-display" style={{ color: '#00C6FF', fontWeight: 700, fontSize: 17 }}>
              {trackResult.eta ? new Date(trackResult.eta).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : 'Calculating...'}
            </span>
          </div>

          <button onClick={clearTrack} style={{ marginTop: 16, background: 'none', border: 'none', color: '#6B7A99', cursor: 'pointer', fontSize: 13 }}>
            ← Track another shipment
          </button>
        </div>
      )}
    </div>
  )
}
