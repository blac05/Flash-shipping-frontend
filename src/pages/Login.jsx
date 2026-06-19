import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Input, Button } from '../components/ui'
import toast from 'react-hot-toast'

export default function Login() {
  const [form, setForm]     = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { login }           = useAuthStore()
  const navigate            = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.email)    e.email    = 'Email is required'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      toast.success(`Welcome back, ${user.fullName.split(' ')[0]}!`)
      navigate(user.role === 'admin' ? '/admin' : user.role === 'courier' ? '/courier' : '/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#060F1E,#0A1628)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,#1A6FD4,#00C6FF)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>⚡</div>
            <div>
              <div className="font-display" style={{ fontSize: 26, fontWeight: 700, color: 'white' }}>FLASH™</div>
              <div style={{ fontSize: 9, color: '#00C6FF', letterSpacing: 2 }}>SHIPPING & DELIVERIES</div>
            </div>
          </Link>
          <h1 className="font-display" style={{ fontSize: 28, color: 'white', marginTop: 28, marginBottom: 8 }}>Welcome Back</h1>
          <p style={{ color: '#6B7A99', fontSize: 14 }}>Sign in to your Flash account</p>
        </div>

        <div style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 16, padding: 32 }}>
          <Input label="Email Address" type="email" value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="you@example.com" error={errors.email} icon="✉" />
          <Input label="Password" type="password" value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            placeholder="••••••••" error={errors.password} icon="🔒" />

          <div style={{ textAlign: 'right', marginBottom: 20, marginTop: -8 }}>
            <Link to="/forgot-password" style={{ fontSize: 13, color: '#1A6FD4', textDecoration: 'none' }}>Forgot password?</Link>
          </div>

          <Button onClick={handleSubmit} loading={loading} style={{ width: '100%', fontSize: 16, padding: '16px' }}>
            Sign In →
          </Button>

          <div style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#6B7A99' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#00C6FF', textDecoration: 'none', fontWeight: 600 }}>Create one →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
