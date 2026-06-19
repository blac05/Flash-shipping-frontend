import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { SectionLabel } from '../components/ui'

export default function B2BPortal() {
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: 'white' }
  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>B2B Portal</SectionLabel>
        <h1 style={{ ...heading, fontSize: 32, marginBottom: 8 }}>Business & Industry Portal</h1>
        <p style={{ color: '#6B7A99', marginBottom: 48 }}>Manage bulk shipments, API keys, custom pricing agreements, and Bill of Lading documents.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20 }}>
          {[
            { icon: '📦', title: 'Bulk Shipments',     desc: 'Upload CSV manifests for multiple shipments at once. Ideal for factories and distributors.' },
            { icon: '🔑', title: 'API Access',         desc: 'Generate API keys to integrate Flash shipping directly into your ERP or warehouse system.' },
            { icon: '📋', title: 'Bill of Lading',     desc: 'Auto-generate BOL, AWB, and customs documents for every international shipment.' },
            { icon: '💰', title: 'Custom Pricing',     desc: 'Negotiate volume-based rates with your dedicated Flash B2B account manager.' },
            { icon: '📊', title: 'Analytics',          desc: 'Full logistics dashboard: spend tracking, delivery performance, and route analytics.' },
            { icon: '🤝', title: 'Dedicated Support',  desc: '24/7 priority support line, dedicated account manager, and SLA guarantees.' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="card">
              <div style={{ fontSize: 36, marginBottom: 14 }}>{icon}</div>
              <h3 style={{ ...heading, fontSize: 19, marginBottom: 10 }}>{title}</h3>
              <p style={{ color: '#6B7A99', fontSize: 14, lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div style={{ background: 'linear-gradient(135deg,rgba(26,111,212,0.2),rgba(0,198,255,0.1))', border: '1px solid rgba(26,111,212,0.3)', borderRadius: 16, padding: '40px', textAlign: 'center', marginTop: 48 }}>
          <h2 style={{ ...heading, fontSize: 26, marginBottom: 12 }}>Ready for Enterprise Logistics?</h2>
          <p style={{ color: '#6B7A99', marginBottom: 24 }}>Contact our B2B team to set up a custom plan for your business.</p>
          <button className="btn-primary" style={{ fontSize: 16, padding: '16px 36px' }}>Contact B2B Sales →</button>
        </div>
      </div>
      <Footer />
    </div>
  )
}
