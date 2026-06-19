import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Bell, Menu, X, LogOut, User, Package } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useNotificationStore } from '../../store/notificationStore'

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [dropOpen, setDropOpen]   = useState(false)
  const { user, logout }          = useAuthStore()
  const { unreadCount }           = useNotificationStore()
  const location                  = useLocation()
  const navigate                  = useNavigate()
  const isLanding                 = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled || !isLanding ? 'rgba(6,15,30,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled || !isLanding ? '1px solid rgba(26,111,212,0.2)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #1A6FD4, #00C6FF)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>⚡</div>
          <div>
            <div className="font-display" style={{ fontSize: 22, fontWeight: 700, color: 'white', lineHeight: 1 }}>FLASH</div>
            <div style={{ fontSize: 8, color: '#00C6FF', letterSpacing: 2 }}>SHIPPING & DELIVERIES</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {['Services', 'Tracking', 'Network'].map(l => (
            <Link key={l} to={`/${l.toLowerCase()}`} style={{ color: '#C8D6E5', textDecoration: 'none', fontSize: 14, fontWeight: 500, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#00C6FF'}
              onMouseLeave={e => e.target.style.color = '#C8D6E5'}
            >{l}</Link>
          ))}

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {/* Notifications */}
              <Link to="/dashboard" style={{ position: 'relative', color: '#C8D6E5', display: 'flex' }}>
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span style={{ position: 'absolute', top: -6, right: -6, width: 16, height: 16, background: '#FF3B30', borderRadius: '50%', fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{unreadCount}</span>
                )}
              </Link>

              {/* User menu */}
              <div style={{ position: 'relative' }}>
                <button onClick={() => setDropOpen(o => !o)} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(26,111,212,0.15)', border: '1px solid rgba(26,111,212,0.4)', borderRadius: 8, padding: '8px 14px', color: 'white', cursor: 'pointer' }}>
                  <User size={16} />
                  <span style={{ fontSize: 13 }}>{user.fullName?.split(' ')[0]}</span>
                </button>
                {dropOpen && (
                  <div style={{ position: 'absolute', top: '110%', right: 0, background: '#112040', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 10, minWidth: 180, overflow: 'hidden', boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}>
                    {[
                      { label: 'Dashboard',  icon: <Package size={14} />, path: '/dashboard' },
                      { label: 'Book Shipment', icon: <Package size={14} />, path: '/book' },
                      { label: 'History',    icon: <Package size={14} />, path: '/history' },
                    ].map(({ label, icon, path }) => (
                      <Link key={label} to={path} onClick={() => setDropOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: '#C8D6E5', textDecoration: 'none', fontSize: 14, transition: 'background 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(26,111,212,0.2)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >{icon} {label}</Link>
                    ))}
                    <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: '#FF3B30', background: 'transparent', border: 'none', width: '100%', fontSize: 14, cursor: 'pointer', borderTop: '1px solid rgba(26,111,212,0.2)' }}>
                      <LogOut size={14} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/login"    className="btn-outline" style={{ padding: '10px 20px', fontSize: 14, textDecoration: 'none', display: 'inline-block' }}>Login</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '10px 20px', fontSize: 14, textDecoration: 'none', display: 'inline-block' }}>Get Started</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
