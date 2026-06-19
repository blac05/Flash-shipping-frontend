import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Input, Select, Button } from '../components/ui'
import toast from 'react-hot-toast'

const ACCOUNT_TYPES = [
  { value: 'personal', label: 'Personal — Individual shipments' },
  { value: 'business', label: 'Business — SME & export shipments' },
  { value: 'industry', label: 'Industry — Factory & B2B logistics' },
]

export default function Register() {
  const [params]          = useSearchParams()
  const [step, setStep]   = useState(1)
  const [loading, setLoading] = useState(false)
  const [locating, setLocating] = useState(false)
  const { register }      = useAuthStore()
  const navigate          = useNavigate()

  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '',
    accountType: params.get('type') || 'personal',
    companyName: '', taxId: '',
    gpsAddress: { lat: '', lng: '', formattedAddress: '' },
    agreeTerms: false,
  })
  const [errors, setErrors] = useState({})

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const autoLocate = () => {
    if (!navigator.geolocation) { toast.error('Geolocation not supported'); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude: lat, longitude: lng } = pos.coords
      // Reverse geocode via Google or fall back to coords
      try {
        const res  = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`)
        const data = await res.json()
        set('gpsAddress', { lat, lng, formattedAddress: data.display_name })
        toast.success('Location detected!')
      } catch {
        set('gpsAddress', { lat, lng, formattedAddress: `${lat.toFixed(5)}, ${lng.toFixed(5)}` })
      }
      setLocating(false)
    }, () => { toast.error('Could not get location'); setLocating(false) })
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.fullName.trim())  e.fullName  = 'Full name is required'
    if (!form.email.trim())     e.email     = 'Email is required'
    if (!form.phone.trim())     e.phone     = 'Phone number is required'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e); return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.gpsAddress.formattedAddress) e.gpsAddress = 'Address is required'
    if (!form.agreeTerms) e.agreeTerms = 'You must agree to the Terms & Conditions'
    if ((form.accountType === 'business' || form.accountType === 'industry') && !form.companyName)
      e.companyName = 'Company name is required'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validateStep2()) return
    setLoading(true)
    try {
      const user = await register(form)
      toast.success(`Welcome to Flash, ${user.fullName.split(' ')[0]}! 🎉`)
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = { marginBottom: 0 }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#060F1E,#0A1628)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg,#1A6FD4,#00C6FF)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>⚡</div>
            <span className="font-display" style={{ fontSize: 22, fontWeight: 700, color: 'white' }}>FLASH™</span>
          </Link>
          <h1 className="font-display" style={{ fontSize: 28, color: 'white', marginTop: 24, marginBottom: 8 }}>Create Account</h1>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
            {[1, 2].map(n => (
              <div key={n} style={{ width: 32, height: 4, borderRadius: 2, background: n <= step ? 'linear-gradient(90deg,#1A6FD4,#00C6FF)' : 'rgba(26,111,212,0.2)', transition: 'all 0.3s' }} />
            ))}
          </div>
          <p style={{ color: '#6B7A99', fontSize: 13, marginTop: 8 }}>Step {step} of 2</p>
        </div>

        <div style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 16, padding: 32 }}>
          {step === 1 ? (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <Select label="Account Type" value={form.accountType} onChange={e => set('accountType', e.target.value)}>
                {ACCOUNT_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </Select>
              <Input label="Full Name / Official Name" value={form.fullName} onChange={e => set('fullName', e.target.value)} placeholder="John Mensah" error={errors.fullName} icon="👤" />
              <Input label="Email Address" type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@company.com" error={errors.email} icon="✉" />
              <Input label="Phone Number" type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+233 XX XXX XXXX" error={errors.phone} icon="📱" />
              <Input label="Password" type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="Min 8 characters" error={errors.password} icon="🔒" />
              <Input label="Confirm Password" type="password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} placeholder="Repeat password" error={errors.confirmPassword} icon="🔒" />
              <Button onClick={() => { if (validateStep1()) setStep(2) }} style={{ width: '100%', marginTop: 8, fontSize: 15, padding: '15px' }}>
                Continue →
              </Button>
            </div>
          ) : (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              {(form.accountType === 'business' || form.accountType === 'industry') && (
                <>
                  <Input label="Company / Organisation Name" value={form.companyName} onChange={e => set('companyName', e.target.value)} placeholder="Acme Industries Ltd." error={errors.companyName} icon="🏢" />
                  <Input label="Tax ID / Business Reg. Number (optional)" value={form.taxId} onChange={e => set('taxId', e.target.value)} placeholder="GH-TAX-XXXXXXXX" />
                </>
              )}

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 12, color: '#6B7A99', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>GPS / Delivery Address</label>
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  <input value={form.gpsAddress.formattedAddress} onChange={e => set('gpsAddress', { ...form.gpsAddress, formattedAddress: e.target.value })}
                    placeholder="Your home or company address" className="input-field" style={{ flex: 1 }} />
                  <button onClick={autoLocate} disabled={locating}
                    style={{ background: 'rgba(26,111,212,0.2)', border: '1px solid rgba(26,111,212,0.4)', borderRadius: 10, padding: '0 14px', color: '#00C6FF', cursor: 'pointer', fontSize: 18, flexShrink: 0 }}>
                    {locating ? '⏳' : '📍'}
                  </button>
                </div>
                {errors.gpsAddress && <span style={{ fontSize: 12, color: '#FF3B30' }}>{errors.gpsAddress}</span>}
                {form.gpsAddress.lat && (
                  <div style={{ fontSize: 12, color: '#00C853', marginTop: 4 }}>✓ Location captured: {(+form.gpsAddress.lat).toFixed(5)}, {(+form.gpsAddress.lng).toFixed(5)}</div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 20, padding: '14px', background: 'rgba(26,111,212,0.08)', borderRadius: 10, border: '1px solid rgba(26,111,212,0.2)' }}>
                <input type="checkbox" id="terms" checked={form.agreeTerms} onChange={e => set('agreeTerms', e.target.checked)} style={{ marginTop: 2, accentColor: '#1A6FD4', width: 16, height: 16 }} />
                <label htmlFor="terms" style={{ fontSize: 13, color: '#C8D6E5', lineHeight: 1.6, cursor: 'pointer' }}>
                  I agree to Flash's <Link to="/terms" style={{ color: '#00C6FF', textDecoration: 'none' }}>Terms & Conditions</Link> and <Link to="/privacy" style={{ color: '#00C6FF', textDecoration: 'none' }}>Privacy Policy</Link>, including consent to GPS-based location services.
                </label>
              </div>
              {errors.agreeTerms && <div style={{ fontSize: 12, color: '#FF3B30', marginBottom: 12 }}>{errors.agreeTerms}</div>}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Button variant="outline" onClick={() => setStep(1)}>← Back</Button>
                <Button onClick={handleSubmit} loading={loading}>Create Account ⚡</Button>
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#6B7A99' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#00C6FF', textDecoration: 'none', fontWeight: 600 }}>Sign in →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
