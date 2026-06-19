import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#060F1E', padding: '56px 24px 28px', borderTop: '1px solid rgba(26,111,212,0.15)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#1A6FD4,#00C6FF)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>⚡</div>
              <span className="font-display" style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>FLASH™</span>
            </div>
            <p style={{ color: '#6B7A99', fontSize: 13, lineHeight: 1.75, maxWidth: 260 }}>
              Flash Shipping & Deliveries™ — the global logistics platform built for the modern world. 500+ harbors. 7 continents. One platform.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {['𝕏', 'in', 'f'].map(s => (
                <div key={s} style={{ width: 34, height: 34, background: 'rgba(26,111,212,0.15)', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C8D6E5', fontSize: 14, cursor: 'pointer' }}>{s}</div>
              ))}
            </div>
          </div>
          {[
            ['Services',  ['Air Freight', 'Ocean Freight', 'Road Freight', 'Courier Service', 'B2B Logistics', 'Customs & Docs']],
            ['Company',   ['About Flash', 'Careers', 'Press', 'Partners', 'Contact Us', 'Blog']],
            ['Legal',     ['Terms & Conditions', 'Privacy Policy', 'Refund Policy', 'Compliance', 'Cookie Policy']],
          ].map(([title, links]) => (
            <div key={title}>
              <div className="font-display" style={{ fontSize: 14, fontWeight: 600, color: '#C8D6E5', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 }}>{title}</div>
              {links.map(l => (
                <Link key={l} to={title === 'Legal' ? `/${l.toLowerCase().replace(/ & /g,'-').replace(/ /g,'-')}` : '#'}
                  style={{ display: 'block', fontSize: 13, color: '#6B7A99', marginBottom: 10, textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#00C6FF'}
                  onMouseLeave={e => e.target.style.color = '#6B7A99'}
                >{l}</Link>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(26,111,212,0.15)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontSize: 13, color: '#6B7A99' }}>© {new Date().getFullYear()} Flash Shipping & Deliveries™. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            {['🌐 Website', '📱 App Store', '🤖 Google Play'].map(l => (
              <span key={l} style={{ fontSize: 12, color: '#6B7A99', cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
