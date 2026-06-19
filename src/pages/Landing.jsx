import { useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Globe from '../components/ui/Globe'
import TrackingWidget from '../components/tracking/TrackingWidget'
import { SectionLabel } from '../components/ui'
import { useRef, useState, useEffect } from 'react'

const SERVICES = [
  { icon: '✈', label: 'Air Freight',       desc: 'Express global delivery via 500+ partner airlines. Guaranteed schedules, real-time cargo tracking.' },
  { icon: '🚢', label: 'Ocean Freight',     desc: 'Full container (FCL) and groupage (LCL) across all major sea routes and 500 harbors.' },
  { icon: '🚚', label: 'Road Freight',      desc: 'Cross-border trucking, last-mile delivery, and oversize cargo logistics across all continents.' },
  { icon: '🏭', label: 'B2B Logistics',     desc: 'Factory-to-factory, supply chain management, and bulk industrial shipments with custom pricing.' },
  { icon: '📦', label: 'Courier Service',   desc: 'Door-to-door same-day and next-day parcel delivery with GPS courier tracking.' },
  { icon: '📋', label: 'Customs & Docs',    desc: 'Bill of Lading, Air Waybill, e-manifest, customs clearance, HS code classification.' },
]

const STATS = [
  { value: 500,  suffix: '+', label: 'Global Harbors' },
  { value: 7,    suffix: '',  label: 'Continents Served' },
  { value: 2,    suffix: 'M+', label: 'Deliveries Done' },
  { value: 99.7, suffix: '%', label: 'On-Time Rate' },
]

const STEPS = [
  { num: '01', title: 'Create Account',    desc: 'Register with your official name, email and GPS address. Auto-location pinpoints your exact home or company.' },
  { num: '02', title: 'Book Shipment',     desc: 'Choose pickup or delivery. Select cargo type, weight, destination. Instant pricing from our engine.' },
  { num: '03', title: 'Track in Real-Time', desc: 'Use your secret tracking code for live location, harbor stops, and exact estimated arrival.' },
  { num: '04', title: 'Confirm Delivery',  desc: 'Slide to confirm receipt when goods arrive. Rate your courier and overall experience.' },
]

const ACCOUNT_TYPES = [
  { type: 'Personal',  icon: '👤', desc: 'For individuals sending packages locally or internationally.', features: ['GPS address auto-detect', 'Door-to-door delivery', 'Real-time tracking', 'Email & push notifications'] },
  { type: 'Business',  icon: '🏢', desc: 'For SMEs needing regular domestic and export shipments.',      features: ['Business invoicing', 'Bulk discounts', 'Dedicated account manager', 'API integration'] },
  { type: 'Industry',  icon: '🏭', desc: 'For factories, manufacturers, and large-scale logistics.',     features: ['B2B custom pricing', 'Bill of Lading issuance', 'Customs clearance support', 'Priority harbor slots'] },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const steps = 60, dur = 1800
      let i = 0
      const t = setInterval(() => {
        i++
        setCount(+(target * i / steps).toFixed(1))
        if (i >= steps) { setCount(target); clearInterval(t) }
      }, dur / steps)
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

export default function Landing() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Personal')

  const S = (bg = '#0A1628') => ({ background: bg, padding: '88px 24px', width: '100%', boxSizing: 'border-box' })
  const container = { maxWidth: 1100, margin: '0 auto' }
  const heading = { fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, color: 'white' }

  return (
    <div style={{ background: '#0A1628' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ ...S('linear-gradient(160deg,#060F1E 0%,#0A1628 50%,#0C1E3A 100%)'), minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 100 }}>
        <div style={{ ...container, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div style={{ animation: 'fadeUp 0.8s ease' }}>
            <SectionLabel>⚡ Worldwide Shipping Network</SectionLabel>
            <h1 style={{ ...heading, fontSize: 'clamp(2.8rem,6vw,4.4rem)', lineHeight: 1.1, marginBottom: 24 }}>
              Ship Anything,<br />
              <span className="gradient-text">Anywhere on Earth.</span>
            </h1>
            <p style={{ color: '#C8D6E5', fontSize: 17, lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
              From auto parts to factory machinery — Flash operates across 500+ harbors on every continent. Air, sea, road, and courier delivery, all in one platform.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: '16px 34px' }} onClick={() => navigate('/register')}>Book a Shipment ⚡</button>
              <button className="btn-outline" style={{ fontSize: 16, padding: '16px 34px' }} onClick={() => navigate('/track')}>Track Package →</button>
            </div>
            <div style={{ display: 'flex', gap: 36, marginTop: 44, flexWrap: 'wrap' }}>
              {STATS.map(({ value, suffix, label }) => (
                <div key={label}>
                  <div style={{ ...heading, fontSize: 28, color: '#00C6FF' }}><Counter target={value} suffix={suffix} /></div>
                  <div style={{ fontSize: 12, color: '#6B7A99', marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', animation: 'float 6s ease-in-out infinite' }}>
            <Globe size={360} />
          </div>
        </div>
      </section>

      {/* ── FLEET STRIP ── */}
      <div style={{ background: '#112040', padding: '20px 24px', borderTop: '1px solid rgba(26,111,212,0.15)', borderBottom: '1px solid rgba(26,111,212,0.15)', overflow: 'hidden' }}>
        <div style={{ ...container, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { icon: '✈', label: 'Air',     dur: '8s',  color: '#00C6FF' },
            { icon: '🚢', label: 'Sea',     dur: '16s', color: '#1A6FD4' },
            { icon: '🚚', label: 'Road',    dur: '11s', color: '#F5A623' },
            { icon: '🛵', label: 'Courier', dur: '6s',  color: '#00C853' },
          ].map(({ icon, label, dur, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontSize: 11, color, fontWeight: 700, width: 48, textAlign: 'right', flexShrink: 0, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</span>
              <div style={{ flex: 1, height: 1, background: `${color}20`, position: 'relative', overflow: 'visible' }}>
                <div style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', animation: `moveVehicle ${dur} linear infinite`, fontSize: 18, lineHeight: 1 }}>{icon}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="services" style={S('#112040')}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <SectionLabel>What We Move</SectionLabel>
            <h2 style={{ ...heading, fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: 16 }}>Every Kind of Cargo,<br />Every Corner of the World</h2>
            <p style={{ color: '#6B7A99', fontSize: 16, maxWidth: 560, margin: '0 auto' }}>From a single parcel to a full industrial container — Flash handles it all with precision and speed.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
            {SERVICES.map(({ icon, label, desc }) => (
              <div key={label} className="card">
                <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
                <h3 style={{ ...heading, fontSize: 20, marginBottom: 10 }}>{label}</h3>
                <p style={{ color: '#6B7A99', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRACKING ── */}
      <section id="tracking" style={S()}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Live Tracking</SectionLabel>
            <h2 style={{ ...heading, fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: 16 }}>Know Exactly Where<br />Your Shipment Is</h2>
          </div>
          <TrackingWidget />
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={S('#112040')}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <SectionLabel>How It Works</SectionLabel>
            <h2 style={{ ...heading, fontSize: 'clamp(2rem,4vw,3rem)' }}>Ship in 4 Simple Steps</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 24 }}>
            {STEPS.map(({ num, title, desc }, i) => (
              <div key={num} style={{ background: '#0A1628', borderRadius: 14, padding: '32px 24px', border: '1px solid rgba(26,111,212,0.25)' }}>
                <div style={{ ...heading, fontSize: 48, color: 'rgba(26,111,212,0.4)', lineHeight: 1, marginBottom: 16 }}>{num}</div>
                <h3 style={{ ...heading, fontSize: 20, marginBottom: 12 }}>{title}</h3>
                <p style={{ color: '#6B7A99', fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACCOUNT TYPES ── */}
      <section id="accounts" style={S()}>
        <div style={container}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Account Types</SectionLabel>
            <h2 style={{ ...heading, fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: 16 }}>Built for Everyone,<br />Scaled for Business</h2>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 32 }}>
            {ACCOUNT_TYPES.map(({ type }) => (
              <button key={type} onClick={() => setActiveTab(type)}
                style={{ background: activeTab === type ? 'linear-gradient(135deg,#1A6FD4,#00C6FF)' : 'transparent', border: `1px solid ${activeTab === type ? 'transparent' : 'rgba(26,111,212,0.4)'}`, borderRadius: 8, padding: '10px 24px', color: 'white', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all 0.2s' }}>
                {type}
              </button>
            ))}
          </div>
          {ACCOUNT_TYPES.filter(a => a.type === activeTab).map(({ type, icon, desc, features }) => (
            <div key={type} style={{ background: '#112040', borderRadius: 16, padding: '40px', border: '1px solid rgba(26,111,212,0.35)', maxWidth: 640, margin: '0 auto', animation: 'fadeIn 0.3s ease' }}>
              <div style={{ fontSize: 52, marginBottom: 16 }}>{icon}</div>
              <h3 style={{ ...heading, fontSize: 26, marginBottom: 12 }}>{type} Account</h3>
              <p style={{ color: '#6B7A99', fontSize: 15, marginBottom: 28 }}>{desc}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28 }}>
                {features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#C8D6E5' }}>
                    <span style={{ color: '#00C853', fontWeight: 700 }}>✓</span> {f}
                  </div>
                ))}
              </div>
              <button className="btn-primary" style={{ fontSize: 15 }} onClick={() => navigate(`/register?type=${type.toLowerCase()}`)}>
                Create {type} Account →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── NETWORK ── */}
      <section id="network" style={S('#112040')}>
        <div style={{ ...container, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <SectionLabel>Global Network</SectionLabel>
            <h2 style={{ ...heading, fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: 20 }}>500+ Harbors.<br />7 Continents.<br />One Platform.</h2>
            <p style={{ color: '#6B7A99', lineHeight: 1.8, fontSize: 15, marginBottom: 32 }}>
              Flash operates the world's most connected shipping network — from mega-ports in Shanghai and Rotterdam to emerging harbors across West Africa and South America.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[['Africa','127 Harbors'],['Europe','98 Harbors'],['Asia Pacific','142 Harbors'],['Americas','89 Harbors'],['Middle East','31 Harbors'],['Oceania','13 Harbors']].map(([r,c]) => (
                <div key={r} style={{ background: '#0A1628', borderRadius: 10, padding: '16px', border: '1px solid rgba(26,111,212,0.2)' }}>
                  <div style={{ fontSize: 12, color: '#6B7A99' }}>{r}</div>
                  <div style={{ ...heading, fontSize: 18, color: '#00C6FF' }}>{c}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: '#0A1628', borderRadius: 16, padding: '32px', border: '1px solid rgba(26,111,212,0.25)' }}>
            <div style={{ fontSize: 12, color: '#6B7A99', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 }}>Shipping Documents We Issue</div>
            {['Bill of Lading (BOL)','Air Waybill (AWB)','Commercial Invoice','Packing List','Certificate of Origin','Customs Declaration','Dangerous Goods Declaration','Insurance Certificate','Shipper\'s Letter of Instruction','Export / Import License Support'].map(doc => (
              <div key={doc} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 0', borderBottom: '1px solid rgba(26,111,212,0.1)', fontSize: 14, color: '#C8D6E5' }}>
                <span style={{ color: '#1A6FD4', fontSize: 16 }}>📄</span> {doc}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'linear-gradient(135deg,rgba(26,111,212,0.3),rgba(10,22,40,1))', padding: '88px 24px', textAlign: 'center', borderTop: '1px solid rgba(26,111,212,0.2)' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>⚡</div>
        <h2 style={{ ...heading, fontSize: 'clamp(2rem,5vw,3rem)', marginBottom: 16 }}>Ready to Ship at the Speed of Flash?</h2>
        <p style={{ color: '#6B7A99', fontSize: 16, maxWidth: 500, margin: '0 auto 36px' }}>Join 2 million+ customers shipping smarter, faster, and further with Flash.</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" style={{ fontSize: 17, padding: '18px 44px' }} onClick={() => navigate('/register')}>Create Free Account</button>
          <button className="btn-outline" style={{ fontSize: 17, padding: '18px 44px' }} onClick={() => navigate('/track')}>Track a Package</button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
