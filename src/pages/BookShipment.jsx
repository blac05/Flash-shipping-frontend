// BookShipment.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Input, Select, Button, SectionLabel } from '../components/ui'
import { useShipmentStore } from '../store/shipmentStore'
import toast from 'react-hot-toast'

const CARGO_TYPES = ['auto_parts','electronics','machinery','building_materials','pharmaceuticals','perishables','clothing','furniture','general']
const MODES       = ['air','sea','road','courier']

export function BookShipment() {
  const navigate = useNavigate()
  const { createShipment, getPriceQuote } = useShipmentStore()
  const [step, setStep]     = useState(1)
  const [loading, setLoading] = useState(false)
  const [quote, setQuote]   = useState(null)
  const [form, setForm]     = useState({
    type: 'delivery', mode: 'air', cargoType: 'general',
    weight: '', length: '', width: '', height: '', declaredValue: '',
    originAddress: '', destinationAddress: '',
    notes: '',
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: 'white' }

  const getQuote = async () => {
    if (!form.weight || !form.originAddress || !form.destinationAddress) {
      toast.error('Fill in weight, origin and destination first'); return
    }
    setLoading(true)
    try {
      const q = await getPriceQuote({ mode: form.mode, weight: +form.weight, cargoType: form.cargoType, originAddress: form.originAddress, destinationAddress: form.destinationAddress })
      setQuote(q)
      setStep(2)
    } catch { toast.error('Could not get price quote') }
    finally { setLoading(false) }
  }

  const handleBook = async () => {
    setLoading(true)
    try {
      const shipment = await createShipment({ ...form, weight: +form.weight, dimensions: { l: +form.length, w: +form.width, h: +form.height }, declaredValue: +form.declaredValue })
      toast.success(`Shipment booked! Code: ${shipment.trackingCode}`)
      navigate(`/shipment/${shipment._id}`)
    } catch { toast.error('Booking failed. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>New Shipment</SectionLabel>
        <h1 style={{ ...heading, fontSize: 32, marginBottom: 8 }}>Book a Shipment</h1>
        <p style={{ color: '#6B7A99', marginBottom: 36 }}>Fill in your shipment details to get a live price quote</p>

        <div style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 16, padding: 32 }}>
          {step === 1 && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Select label="Shipment Type" value={form.type} onChange={e => set('type', e.target.value)}>
                  <option value="delivery">Delivery — We deliver to them</option>
                  <option value="pickup">Pickup — We collect from them</option>
                </Select>
                <Select label="Transport Mode" value={form.mode} onChange={e => set('mode', e.target.value)}>
                  {MODES.map(m => <option key={m} value={m}>{m.charAt(0).toUpperCase()+m.slice(1)} Freight</option>)}
                </Select>
              </div>
              <Select label="Cargo Type" value={form.cargoType} onChange={e => set('cargoType', e.target.value)}>
                {CARGO_TYPES.map(c => <option key={c} value={c}>{c.replace(/_/g,' ').replace(/\b\w/g,l=>l.toUpperCase())}</option>)}
              </Select>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12 }}>
                <Input label="Weight (kg)" type="number" value={form.weight} onChange={e => set('weight', e.target.value)} placeholder="0.0" />
                <Input label="Length (cm)" type="number" value={form.length} onChange={e => set('length', e.target.value)} placeholder="0" />
                <Input label="Width (cm)"  type="number" value={form.width}  onChange={e => set('width', e.target.value)}  placeholder="0" />
                <Input label="Height (cm)" type="number" value={form.height} onChange={e => set('height', e.target.value)} placeholder="0" />
              </div>
              <Input label="Declared Value (USD)" type="number" value={form.declaredValue} onChange={e => set('declaredValue', e.target.value)} placeholder="0.00" icon="$" />
              <Input label="Origin Address" value={form.originAddress} onChange={e => set('originAddress', e.target.value)} placeholder="Pickup / sender address" icon="📍" />
              <Input label="Destination Address" value={form.destinationAddress} onChange={e => set('destinationAddress', e.target.value)} placeholder="Delivery address" icon="🏁" />
              <Input label="Special Instructions (optional)" value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Handle with care, fragile items..." />
              <Button onClick={getQuote} loading={loading} style={{ width: '100%', fontSize: 15, padding: '15px' }}>Get Price Quote →</Button>
            </div>
          )}

          {step === 2 && quote && (
            <div style={{ animation: 'fadeUp 0.4s ease' }}>
              <h2 style={{ ...heading, fontSize: 24, marginBottom: 24 }}>Price Quote</h2>
              <div style={{ background: '#0A1628', borderRadius: 12, padding: 24, marginBottom: 24, border: '1px solid rgba(26,111,212,0.2)' }}>
                {[['Base Rate', quote.base],['Weight Charge', quote.weight],['Zone Surcharge', quote.zone],['Cargo Surcharge', quote.cargo],].map(([label, val]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(26,111,212,0.1)', fontSize: 14, color: '#C8D6E5' }}>
                    <span>{label}</span><span>${val?.toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0 0', fontSize: 20, fontWeight: 700, color: '#00C6FF' }}>
                  <span className="font-display">TOTAL</span><span className="font-display">${quote.total?.toFixed(2)} {quote.currency}</span>
                </div>
              </div>
              <p style={{ color: '#6B7A99', fontSize: 13, marginBottom: 24 }}>Estimated arrival: <strong style={{ color: 'white' }}>{quote.etaDays} business days</strong></p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Button variant="outline" onClick={() => setStep(1)}>← Modify</Button>
                <Button onClick={handleBook} loading={loading}>Confirm & Book ⚡</Button>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default BookShipment
