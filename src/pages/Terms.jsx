import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { SectionLabel } from '../components/ui'

const SECTION = ({ title, children }) => (
  <div style={{ marginBottom: 36 }}>
    <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 20, color: 'white', marginBottom: 12 }}>{title}</h2>
    <div style={{ color: '#C8D6E5', fontSize: 15, lineHeight: 1.8 }}>{children}</div>
  </div>
)

export function Terms() {
  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>Legal</SectionLabel>
        <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 36, color: 'white', marginBottom: 8 }}>Terms & Conditions</h1>
        <p style={{ color: '#6B7A99', fontSize: 13, marginBottom: 48 }}>Last updated: January 2026 · Flash Shipping & Deliveries™</p>

        <SECTION title="1. Acceptance of Terms">
          By accessing or using Flash Shipping & Deliveries™ ("Flash", "we", "us"), you agree to be bound by these Terms and Conditions. If you do not agree, you may not use our services. These terms apply to all users including personal, business, and industry account holders.
        </SECTION>
        <SECTION title="2. Services Provided">
          Flash provides logistics and shipping services including but not limited to: air freight, ocean freight, road freight, courier delivery, customs documentation, and B2B logistics management. Services are available subject to route availability and regulatory compliance in applicable jurisdictions.
        </SECTION>
        <SECTION title="3. Account Registration">
          You must provide accurate, complete information during registration including your official name, valid email address, and GPS delivery address. You are responsible for maintaining the security of your account credentials. Flash reserves the right to suspend accounts found to contain false information.
        </SECTION>
        <SECTION title="4. Prohibited Shipments">
          Flash does not transport: illegal drugs or controlled substances, weapons and ammunition, counterfeit goods, live animals (without proper documentation), hazardous materials (without prior declaration and approval), or any items prohibited under international trade law.
        </SECTION>
        <SECTION title="5. Pricing and Payment">
          All prices are calculated at the time of booking based on weight, dimensions, cargo type, transport mode, and route. Flash reserves the right to adjust pricing based on fuel surcharges, regulatory changes, or route-specific conditions. Payments are non-refundable once a shipment is picked up.
        </SECTION>
        <SECTION title="6. Liability and Claims">
          Flash's liability for lost or damaged goods is limited to the declared value at booking or USD $100, whichever is lower, unless additional insurance is purchased. Claims must be submitted within 7 days of the delivery date. Flash is not liable for delays caused by customs, weather, strikes, or force majeure events.
        </SECTION>
        <SECTION title="7. Delivery Confirmation">
          By sliding to confirm delivery in the Flash application, you acknowledge receipt of your shipment in satisfactory condition. Flash's liability for the shipment ceases upon confirmed delivery.
        </SECTION>
        <SECTION title="8. B2B and Industry Accounts">
          B2B clients are subject to separate Service Level Agreements (SLAs). Flash issues official Bills of Lading (BOL) and Air Waybills (AWB) for qualifying international shipments. Customs declarations are the client's responsibility; Flash facilitates but does not guarantee customs clearance.
        </SECTION>
        <SECTION title="9. Modifications to Terms">
          Flash reserves the right to modify these Terms at any time. Continued use of the platform after changes are published constitutes acceptance of the new Terms.
        </SECTION>
        <SECTION title="10. Governing Law">
          These Terms shall be governed by and construed in accordance with applicable international commerce law. Disputes shall be submitted to binding arbitration.
        </SECTION>
      </div>
      <Footer />
    </div>
  )
}

export function Privacy() {
  return (
    <div style={{ background: '#0A1628', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '104px 24px 60px' }}>
        <SectionLabel>Legal</SectionLabel>
        <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 36, color: 'white', marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ color: '#6B7A99', fontSize: 13, marginBottom: 48 }}>Last updated: January 2026 · Flash Shipping & Deliveries™</p>

        <SECTION title="1. Information We Collect">
          We collect: account registration data (name, email, phone), GPS location data for delivery address purposes, shipment history and preferences, device and usage analytics, and payment information (processed securely via Stripe/PayPal — we do not store card numbers).
        </SECTION>
        <SECTION title="2. How We Use Your Information">
          Your data is used to: process and deliver shipments, send notifications (email, SMS, push) about your orders, improve our services and routing algorithms, comply with customs and regulatory requirements, and provide customer support.
        </SECTION>
        <SECTION title="3. GPS and Location Data">
          Flash collects GPS coordinates to accurately identify pickup and delivery locations. Location data is used solely for logistics purposes and is not sold to third parties. You may disable location access in your device settings, but this may affect service accuracy.
        </SECTION>
        <SECTION title="4. Data Sharing">
          We share data with: courier partners (for delivery assignment), customs authorities (as required by law), payment processors (Stripe, PayPal), and cloud infrastructure providers (AWS, MongoDB Atlas). We do not sell your personal data.
        </SECTION>
        <SECTION title="5. Data Retention">
          Shipment records are retained for 7 years for legal and audit purposes. Account data is retained until deletion is requested. You may request deletion of your account and associated data at any time via settings.
        </SECTION>
        <SECTION title="6. Security">
          All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Access to personal data is restricted to authorised personnel only. We conduct regular security audits and penetration testing.
        </SECTION>
        <SECTION title="7. Your Rights">
          You have the right to: access your personal data, correct inaccurate data, request deletion of your data, object to processing, and lodge a complaint with a data protection authority.
        </SECTION>
        <SECTION title="8. Contact">
          For privacy-related enquiries: privacy@flashshipping.com
        </SECTION>
      </div>
      <Footer />
    </div>
  )
}

export default Terms
