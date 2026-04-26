import { PortalFrame } from '@/components/portal/PortalFrame';
import { SectionTitle, ServiceCard } from '@/components/portal/PortalCards';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <PortalFrame title="Public Services Directory" subtitle="Find and request essential government services online, fast, secure, and accessible.">
      <section className="portal-card" style={{ padding: 14, marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="input" style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#fff', flex: 1 }}>Search for services...</span>
          <button className="button button-primary" style={{ padding: '14px 18px' }}>Search</button>
        </div>
      </section>

      <section style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-success">All Services</span>
          <span className="badge" style={{ background: '#eaf4ff', color: '#2440ad' }}>Health & Social</span>
          <span className="badge" style={{ background: '#fff', color: '#55607a', border: '1px solid #d9e2f0' }}>Barangay Documents</span>
          <span className="badge" style={{ background: '#fff', color: '#55607a', border: '1px solid #d9e2f0' }}>Business & Licensing</span>
        </div>
      </section>

      <div style={{ display: 'grid', gap: 14 }}>
        <Link href="/request-document?service=Barangay%20Clearance" style={{ display: 'block' }}><ServiceCard title="Barangay Clearance" copy="Official document for transactions and good standing verification." tone="green" /></Link>
        <Link href="/request-document?service=Certificate%20of%20Residency" style={{ display: 'block' }}><ServiceCard title="Certificate of Residency" copy="Certification that you are a resident of the specific barangay." tone="orange" /></Link>
        <Link href="/request-document?service=Business%20Permit" style={{ display: 'block' }}><ServiceCard title="Business Permit" copy="New applications and renewals for local businesses." tone="blue" /></Link>
        <Link href="/request-document?service=Good%20Moral%20Certificate" style={{ display: 'block' }}><ServiceCard title="Good Moral Certificate" copy="Document certifying good character standing for applications." tone="violet" /></Link>
        <Link href="/request-document?service=Indigency%20Certificate" style={{ display: 'block' }}><ServiceCard title="Indigency Certificate" copy="Required for welfare benefits, health assistance, and scholarships." tone="red" /></Link>
      </div>
    </PortalFrame>
  );
}
