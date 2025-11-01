import React from 'react';
import BasicPortraitCard from './BasicPortraitCard';
import './BasicPortraitCard.css';

const Avatar = ({ initials = 'JD' }) => (
  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{initials}</div>
  </div>
);

export default function App() {
  return (
    <div style={{ padding: '2rem', backgroundColor: '#f6f7fb', minHeight: '100vh', display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>

      {/* Testimonial example */}
      <BasicPortraitCard
        variant="testimonial"
        name="Alex Morgan"
        role="Head of Product, Acme Inc."
        avatar={<div>AM</div>}
        content={<p>Using this library transformed our onboarding — the component is clean, accessible, and delightful to use.</p>}
        actions={[{ label: 'Read case study', href: '#' }, { label: 'Contact', onClick: () => console.log('contact') }]}
        accentColor="#06b6d4"
        animation="pop"
      />

      {/* VIP example (minimal) */}
      <BasicPortraitCard
        variant="vip"
        name="Dr. Lydia Park"
        role="Founder & CEO"
        avatar={<div>LP</div>}
        content={<p style={{ margin: 0 }}>Welcome Lydia — honored to introduce our keynote speaker for this year.</p>}
        actions={[{ label: 'View profile', href: '#' }, { label: 'Message', variant: 'ghost', onClick: () => console.log('message') }]}
        accentColor="#0b6cff"
        size="lg"
        animation="pop"
      />

      {/* Client biography example */}
      <BasicPortraitCard
        variant="bio"
        layout="vertical"
        name="Samir Khandelwal"
        role="Senior Designer"
        avatar={<div>SK</div>}
        avatarSize={100}
        content={<div><p style={{ marginTop: 0 }}>Samir has 10+ years of experience designing delightful mobile experiences. Specializes in research-driven design and high-fidelity prototyping.</p>
                    <div style={{ marginTop: 8 }} className="bp-chip bp-chip--tenure">Tenurity: 12 years</div>
                 </div>}
        actions={[{ label: 'Portfolio', href: '#' }]}
        accentColor="#475569"
        animation="pop"
      />

    </div>
  );
}
