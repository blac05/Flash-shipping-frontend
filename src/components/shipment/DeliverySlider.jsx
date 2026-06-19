import { useState, useRef } from 'react'
import { useShipmentStore } from '../../store/shipmentStore'
import toast from 'react-hot-toast'

export default function DeliverySlider({ shipmentId, onConfirmed }) {
  const [sliderVal, setSliderVal]   = useState(0)
  const [dragging, setDragging]     = useState(false)
  const [confirmed, setConfirmed]   = useState(false)
  const [rating, setRating]         = useState(0)
  const [comment, setComment]       = useState('')
  const [submitting, setSubmitting] = useState(false)
  const trackRef = useRef()
  const { confirmDelivery, rateShipment } = useShipmentStore()

  const handleMouseMove = e => {
    if (!dragging || !trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const pct  = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
    setSliderVal(pct)
    if (pct >= 90) triggerConfirm()
  }

  const handleTouchMove = e => {
    if (!dragging || !trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const pct  = Math.min(100, Math.max(0, ((e.touches[0].clientX - rect.left) / rect.width) * 100))
    setSliderVal(pct)
    if (pct >= 90) triggerConfirm()
  }

  const triggerConfirm = async () => {
    setDragging(false)
    setSliderVal(100)
    try {
      await confirmDelivery(shipmentId)
      setConfirmed(true)
      toast.success('Delivery confirmed! 🎉')
    } catch {
      setSliderVal(0)
      toast.error('Could not confirm delivery. Please try again.')
    }
  }

  const handleSubmitRating = async () => {
    if (!rating) return
    setSubmitting(true)
    try {
      await rateShipment(shipmentId, rating, comment)
      toast.success('Thank you for your rating!')
      onConfirmed?.()
    } catch {
      toast.error('Failed to submit rating.')
    } finally {
      setSubmitting(false)
    }
  }

  if (confirmed) return (
    <div style={{ textAlign: 'center', animation: 'fadeUp 0.4s ease' }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>✅</div>
      <h3 className="font-display" style={{ fontSize: 24, color: 'white', marginBottom: 8 }}>Delivery Confirmed!</h3>
      <p style={{ color: '#6B7A99', fontSize: 14, marginBottom: 28 }}>Rate your overall Flash experience</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 20 }}>
        {[1, 2, 3, 4, 5].map(s => (
          <span key={s} onClick={() => setRating(s)}
            style={{ fontSize: 36, cursor: 'pointer', color: s <= rating ? '#F5A623' : '#2A3B55', transition: 'all 0.15s', transform: s <= rating ? 'scale(1.15)' : 'scale(1)' }}>
            ★
          </span>
        ))}
      </div>

      {rating > 0 && (
        <>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Leave a comment (optional)"
            rows={3}
            style={{ width: '100%', background: '#060F1E', border: '1px solid rgba(26,111,212,0.35)', borderRadius: 10, padding: '12px 16px', color: 'white', fontSize: 14, fontFamily: "'Inter', sans-serif", resize: 'vertical', outline: 'none', marginBottom: 16, boxSizing: 'border-box' }}
          />
          <button onClick={handleSubmitRating} disabled={submitting}
            className="btn-primary" style={{ width: '100%' }}>
            {submitting ? 'Submitting...' : 'Submit Rating'}
          </button>
        </>
      )}
    </div>
  )

  return (
    <div>
      <p style={{ fontSize: 13, color: '#6B7A99', marginBottom: 12, textAlign: 'center' }}>
        Drag the slider to the right to confirm you have received your package
      </p>
      <div
        ref={trackRef}
        style={{ position: 'relative', height: 60, background: '#0A1628', borderRadius: 30, overflow: 'hidden', cursor: 'grab', userSelect: 'none', border: '1px solid rgba(26,111,212,0.3)' }}
        onMouseDown={() => setDragging(true)}
        onMouseMove={handleMouseMove}
        onMouseUp={() => { if (!confirmed) setSliderVal(0); setDragging(false) }}
        onMouseLeave={() => { if (!confirmed) setSliderVal(0); setDragging(false) }}
        onTouchStart={() => setDragging(true)}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => { if (!confirmed) setSliderVal(0); setDragging(false) }}
      >
        {/* Fill track */}
        <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${sliderVal}%`, background: 'linear-gradient(90deg,rgba(26,111,212,0.4),rgba(0,198,255,0.7))', transition: dragging ? 'none' : 'width 0.4s ease' }} />

        {/* Thumb */}
        <div style={{
          position: 'absolute', top: '50%', left: `calc(${sliderVal}% - 26px)`,
          transform: 'translateY(-50%)', width: 52, height: 52,
          background: 'linear-gradient(135deg,#1A6FD4,#00C6FF)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, boxShadow: '0 4px 20px rgba(0,198,255,0.5)',
          transition: dragging ? 'none' : 'left 0.4s ease', userSelect: 'none',
        }}>⚡</div>

        {/* Label */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', color: 'rgba(255,255,255,0.4)', fontSize: 13, pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          Slide to confirm receipt →
        </div>
      </div>
    </div>
  )
}
