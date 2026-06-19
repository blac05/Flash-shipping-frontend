// TrackPackage.jsx
import { useParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import TrackingWidget from '../components/tracking/TrackingWidget'
import { SectionLabel } from '../components/ui'

export default function TrackPackage() {
  const { code } = useParams()
  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '104px 24px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <SectionLabel>Live Tracking</SectionLabel>
          <h1 className="font-display" style={{ fontSize: 36, color: 'white', marginBottom: 12 }}>Track Your Shipment</h1>
          <p style={{ color: '#6B7A99' }}>Enter your secret tracking code to see real-time status and location</p>
        </div>
        <TrackingWidget initialCode={code || ''} />
      </div>
      <Footer />
    </div>
  )
}
