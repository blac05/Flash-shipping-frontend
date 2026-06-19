// ─── Button ──────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', loading, disabled, onClick, type = 'button', style = {} }) {
  const sizes = { sm: '10px 18px', md: '14px 28px', lg: '18px 40px' }
  const base = {
    border: 'none', borderRadius: 10, fontFamily: "'Rajdhani', sans-serif",
    fontWeight: 700, cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.6 : 1,
    transition: 'all 0.2s ease', padding: sizes[size], fontSize: size === 'lg' ? 17 : size === 'sm' ? 13 : 15,
  }
  const variants = {
    primary: { background: 'linear-gradient(135deg,#1A6FD4,#00C6FF)', color: 'white', boxShadow: '0 8px 24px rgba(26,111,212,0.3)' },
    outline:  { background: 'transparent', color: 'white', border: '2px solid rgba(26,111,212,0.5)' },
    ghost:    { background: 'rgba(26,111,212,0.1)', color: '#C8D6E5', border: '1px solid rgba(26,111,212,0.2)' },
    danger:   { background: 'linear-gradient(135deg,#FF3B30,#FF6B6B)', color: 'white' },
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} style={{ ...base, ...variants[variant], ...style }}>
      {loading ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><Spinner size={14} /> Loading...</span> : children}
    </button>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────
export function Input({ label, error, icon, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: 'block', fontSize: 12, color: '#6B7A99', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</label>}
      <div style={{ position: 'relative' }}>
        {icon && <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#6B7A99', fontSize: 16 }}>{icon}</span>}
        <input {...props} style={{ width: '100%', background: '#060F1E', border: `1px solid ${error ? '#FF3B30' : 'rgba(26,111,212,0.4)'}`, borderRadius: 10, padding: icon ? '14px 18px 14px 42px' : '14px 18px', color: 'white', fontSize: 15, fontFamily: "'Inter', sans-serif", outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box', ...props.style }} />
      </div>
      {error && <span style={{ fontSize: 12, color: '#FF3B30', marginTop: 4, display: 'block' }}>{error}</span>}
    </div>
  )
}

// ─── Select ───────────────────────────────────────────────────────────────────
export function Select({ label, error, children, ...props }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: 'block', fontSize: 12, color: '#6B7A99', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</label>}
      <select {...props} style={{ width: '100%', background: '#060F1E', border: `1px solid ${error ? '#FF3B30' : 'rgba(26,111,212,0.4)'}`, borderRadius: 10, padding: '14px 18px', color: 'white', fontSize: 15, fontFamily: "'Inter', sans-serif", outline: 'none', boxSizing: 'border-box', ...props.style }}>
        {children}
      </select>
      {error && <span style={{ fontSize: 12, color: '#FF3B30', marginTop: 4, display: 'block' }}>{error}</span>}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────
const BADGE_COLORS = {
  pending:          { bg: 'rgba(245,166,35,0.15)',  color: '#F5A623' },
  in_transit:       { bg: 'rgba(33,150,243,0.15)',  color: '#2196F3' },
  picked_up:        { bg: 'rgba(0,198,255,0.15)',   color: '#00C6FF' },
  at_hub:           { bg: 'rgba(26,111,212,0.2)',   color: '#1A6FD4' },
  out_for_delivery: { bg: 'rgba(0,200,83,0.15)',    color: '#00C853' },
  delivered:        { bg: 'rgba(0,200,83,0.2)',     color: '#00C853' },
  failed:           { bg: 'rgba(255,59,48,0.15)',   color: '#FF3B30' },
  personal:         { bg: 'rgba(26,111,212,0.15)',  color: '#2196F3' },
  business:         { bg: 'rgba(245,166,35,0.15)',  color: '#F5A623' },
  industry:         { bg: 'rgba(0,198,255,0.15)',   color: '#00C6FF' },
  air:              { bg: 'rgba(0,198,255,0.15)',   color: '#00C6FF' },
  sea:              { bg: 'rgba(26,111,212,0.15)',  color: '#1A6FD4' },
  road:             { bg: 'rgba(245,166,35,0.15)',  color: '#F5A623' },
  courier:          { bg: 'rgba(0,200,83,0.15)',    color: '#00C853' },
}
export function Badge({ label, type }) {
  const c = BADGE_COLORS[type] || { bg: 'rgba(107,122,153,0.15)', color: '#6B7A99' }
  return (
    <span style={{ background: c.bg, color: c.color, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>
      {label || type?.replace(/_/g, ' ')}
    </span>
  )
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 24, color = '#00C6FF' }) {
  return (
    <div style={{ width: size, height: size, border: `2px solid rgba(0,198,255,0.2)`, borderTop: `2px solid ${color}`, borderRadius: '50%', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, hover = true }) {
  return (
    <div className={hover ? 'card' : ''} style={{ background: '#112040', border: '1px solid rgba(26,111,212,0.25)', borderRadius: 14, padding: 28, ...style }}>
      {children}
    </div>
  )
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = 520 }) {
  if (!open) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,15,30,0.85)', backdropFilter: 'blur(6px)' }} />
      <div style={{ position: 'relative', background: '#112040', border: '1px solid rgba(26,111,212,0.35)', borderRadius: 16, width: '100%', maxWidth: width, maxHeight: '90vh', overflowY: 'auto', animation: 'fadeUp 0.3s ease' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 28px', borderBottom: '1px solid rgba(26,111,212,0.2)' }}>
          <h2 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>{title}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#6B7A99', cursor: 'pointer', fontSize: 22, lineHeight: 1 }}>×</button>
        </div>
        <div style={{ padding: 28 }}>{children}</div>
      </div>
    </div>
  )
}

// ─── Section Label ────────────────────────────────────────────────────────────
export function SectionLabel({ children }) {
  return <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#00C6FF', marginBottom: 12, display: 'block' }}>{children}</span>
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider({ style = {} }) {
  return <div style={{ height: 1, background: 'rgba(26,111,212,0.15)', margin: '24px 0', ...style }} />
}
