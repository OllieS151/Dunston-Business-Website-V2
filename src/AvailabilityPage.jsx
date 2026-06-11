// Availability Page
// NOTE: Current availability is not confirmed.
// Replace the PLACEHOLDER_UNITS array with live data when available.
// The page is intentionally designed around a strong "Contact Us" CTA
// so it remains useful even with placeholder content.

// =====================================================================
// PLACEHOLDER DATA — replace with live availability when confirmed
// =====================================================================
const PLACEHOLDER_UNITS = [
  {
    id: 'a1',
    building: 'Barn 3',
    type: 'Serviced Office',
    size: '320 sq ft',
    sizeDetail: 'Suitable for 2–3 people',
    term: 'From 3 months',
    features: ['Reception included', 'Broadband & PBX', 'Kitchenette access', 'Free parking'],
    status: 'enquire',
  },
  {
    id: 'a2',
    building: 'Barn 7',
    type: 'Managed Office',
    size: '850 sq ft',
    sizeDetail: 'Suitable for 5–8 people',
    term: '3 months — 10 years',
    features: ['First-floor suite', 'Full fit-out flexibility', 'IT & telephony included', 'Ground-source heating'],
    status: 'enquire',
  },
  {
    id: 'a3',
    building: 'Lodge 12b',
    type: 'Serviced Office',
    size: '480 sq ft',
    sizeDetail: 'Suitable for 3–4 people',
    term: 'From 3 months',
    features: ['Move-in ready', 'All utilities included', 'Manned reception', 'Woodland views'],
    status: 'enquire',
  },
  {
    id: 'a4',
    building: 'Barn 4 — First Floor',
    type: 'Managed Suite',
    size: '1,200 sq ft',
    sizeDetail: 'Suitable for 8–12 people',
    term: '3 months — 10 years',
    features: ['Newly refurbished 2026', 'Open-plan or cellular layout', 'Dedicated broadband available', 'Private entrance'],
    status: 'enquire',
  },
  {
    id: 'a5',
    building: 'Log Cabin — Various',
    type: 'Virtual Office',
    size: 'Address & mail only',
    sizeDetail: 'Prestigious ST18 9AB address',
    term: 'Monthly rolling',
    features: ['Mail handling included', 'Telephone answering option', 'Meeting room access', 'Professional address'],
    status: 'enquire',
  },
  {
    id: 'a6',
    building: 'Various locations',
    type: 'Commercial Lease',
    size: '900–10,000+ sq ft',
    sizeDetail: 'Bespoke to requirements',
    term: 'Bespoke — up to 10 years',
    features: ['Larger floorplates available', 'Full fit-out to spec', 'Brand your own space', 'Lower per-sq-ft rates'],
    status: 'enquire',
  },
];

function AvailabilityCard({ unit }) {
  const { navigate } = useRouter();
  return (
    <article className="availability-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span className="availability-badge availability-badge--enquire">Enquire for availability</span>
        </div>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--dbv-mist)', fontWeight: 600 }}>{unit.building}</span>
      </div>
      <h3 style={{ margin: '8px 0 4px', fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--dbv-forest)', fontWeight: 500, lineHeight: 1.1 }}>{unit.type}</h3>
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--dbv-sage)' }}>Size</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--dbv-forest)', fontWeight: 500, marginTop: 2 }}>{unit.size}</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)', marginTop: 2 }}>{unit.sizeDetail}</div>
        </div>
        <div style={{ borderLeft: '1px solid var(--color-border)', paddingLeft: 20 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--dbv-sage)' }}>Term</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--dbv-forest)', fontWeight: 500, marginTop: 2 }}>{unit.term}</div>
        </div>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: '4px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 16px' }}>
        {unit.features.map((f, i) => (
          <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-graphite)' }}>
            <span style={{ color: 'var(--dbv-sage)', flexShrink: 0, marginTop: 2 }}><Icon name="check" size={13} stroke={2} /></span>{f}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid var(--color-rule)' }}>
        <button onClick={() => navigate('contact')} className="btn btn--primary btn--sm" style={{ width: '100%', justifyContent: 'center' }}>
          Enquire About This Space <Icon name="arrowRight" size={13} stroke={2} />
        </button>
      </div>
    </article>
  );
}

function AvailabilityHeroBanner() {
  const { navigate } = useRouter();
  return (
    <section style={{ padding: '56px 0', background: 'var(--dbv-stone)', color: 'var(--dbv-forest)' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <Icon name="phone" size={18} stroke={1.8} />
              <span className="eyebrow" style={{ color: 'var(--dbv-forest-soft)' }}>Speak to us about availability</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 36, lineHeight: 1.1, color: 'var(--dbv-forest)', margin: '0 0 8px' }}>
              Availability changes weekly — call us for the latest.
            </h2>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'var(--dbv-forest-soft)', margin: 0 }}>
              We answer all enquiries within one business day and can arrange a site visit at short notice.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <a href="tel:01785711600" className="btn btn--primary btn--lg">
              <Icon name="phone" size={14} /> 01785 711600
            </a>
            <button onClick={() => navigate('contact')} className="btn btn--ghost btn--lg">
              Send Enquiry <Icon name="arrowRight" size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AvailabilityNotice() {
  return (
    <section style={{ padding: '28px 0', background: 'var(--dbv-cream-warm)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        <div className="info-notice" style={{ maxWidth: 860, margin: '0 auto' }}>
          <strong style={{ color: 'var(--dbv-forest)' }}>Please note:</strong> The units shown below represent the types of space we regularly have available. Specific unit availability, exact sizing, and current pricing change frequently. Contact reception on <a href="tel:01785711600" style={{ color: 'var(--dbv-forest)', fontWeight: 600 }}>01785 711600</a> or <a href="mailto:enquiries@dbv.co.uk" style={{ color: 'var(--dbv-forest)', fontWeight: 600 }}>enquiries@dbv.co.uk</a> for confirmed current availability.
        </div>
      </div>
    </section>
  );
}

function SpaceTypeTabs() {
  const { navigate } = useRouter();
  const types = ['All types', 'Serviced', 'Managed', 'Virtual Office', 'Commercial Lease'];
  const [active, setActive] = React.useState('All types');
  const filtered = active === 'All types'
    ? PLACEHOLDER_UNITS
    : PLACEHOLDER_UNITS.filter(u => u.type.toLowerCase().includes(active.toLowerCase()));

  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-cream)' }}>
      <div className="container">
        <SectionHead
          eyebrow="Current availability"
          italic="spaces available to view now"
          title="Find your next office."
          subtitle="A selection of the types of space we have available. Exact unit availability varies — please contact us to confirm."
        />

        {/* Type filter tabs */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40, justifyContent: 'center' }}>
          {types.map(t => (
            <button key={t} onClick={() => setActive(t)} style={{
              fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 500,
              padding: '10px 18px', borderRadius: 999, cursor: 'pointer',
              background: active === t ? 'var(--dbv-forest)' : 'transparent',
              color: active === t ? 'var(--dbv-cream)' : 'var(--dbv-forest)',
              border: active === t ? '1px solid var(--dbv-forest)' : '1px solid var(--color-border)',
              transition: 'all .15s',
            }}>{t}</button>
          ))}
        </div>

        <div className="dbv-grid-3" style={{ gap: 24 }}>
          {filtered.map(u => <AvailabilityCard key={u.id} unit={u} />)}
        </div>

        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'var(--dbv-graphite)', marginBottom: 24 }}>
            Don't see what you need? We may have unlisted units — call us.
          </p>
          <div className="dbv-btn-row" style={{ justifyContent: 'center' }}>
            <a href="tel:01785711600" className="btn btn--primary btn--lg">
              <Icon name="phone" size={14} /> 01785 711600
            </a>
            <button onClick={() => navigate('contact')} className="btn btn--ghost btn--lg">Send an Enquiry</button>
            <button onClick={() => navigate('sitemap')} className="btn btn--ghost btn--lg">View Site Map</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyRentHere() {
  const tiles = [
    { icon: 'building', title: 'From 3 months', body: 'No long lock-ins. Start with a short flexible term and extend as you grow.' },
    { icon: 'wifi', title: 'Plug & work', body: 'Fibre, PBX phones, and IT support from day one. No setup headaches.' },
    { icon: 'shield', title: 'All in one invoice', body: 'On serviced and managed packages, utilities, cleaning, and security are included.' },
    { icon: 'trees', title: '25 acres of countryside', body: 'Heritage buildings, courtyards, and views over Cannock Chase.' },
    { icon: 'car', title: '5 min from M6 J13', body: 'Free parking, EV charge points, and easy access from the motorway.' },
    { icon: 'user', title: 'A real welcome', body: 'Manned reception, 24/7 site access, and a team that knows your name.' },
  ];
  return (
    <section style={{ padding: '88px 0', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)' }}>
      <div className="container">
        <SectionHead
          dark
          eyebrow="Why choose DBV"
          italic="everything included"
          title="More than just four walls."
        />
        <div className="dbv-grid-3" style={{ border: '1px solid rgba(245,240,232,.10)', borderRight: 0, borderBottom: 0, borderRadius: 4, overflow: 'hidden', gap: 0 }}>
          {tiles.map((t, i) => (
            <div key={i} style={{
              padding: '32px 28px',
              borderRight: '1px solid rgba(245,240,232,.10)',
              borderBottom: '1px solid rgba(245,240,232,.10)',
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', border: '1px solid var(--dbv-stone)', color: 'var(--dbv-stone)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={t.icon} size={20} stroke={1.4} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--dbv-cream)', fontWeight: 500 }}>{t.title}</h3>
              <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.6, color: 'rgba(245,240,232,.78)' }}>{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AvailabilityFaqSection() {
  // FAQ schema injected into document head for SEO
  React.useEffect(() => {
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How much does office space at DBV cost?',
          acceptedAnswer: { '@type': 'Answer', text: 'Office space at Dunston Business Village starts from £12.50 per sq ft. Serviced offices include all utilities, broadband, and reception. Managed and leased options are priced based on size and specification. Contact us for a personalised quote.' },
        },
        {
          '@type': 'Question',
          name: 'What is the minimum lease term?',
          acceptedAnswer: { '@type': 'Answer', text: 'Serviced offices are available on terms from as little as three months. Managed offices can be taken from three months up to ten years. Virtual offices operate on a monthly rolling basis.' },
        },
        {
          '@type': 'Question',
          name: 'How quickly can I move in?',
          acceptedAnswer: { '@type': 'Answer', text: 'Serviced offices are move-in ready — once terms are agreed we can typically have you set up within a few days. Managed suites requiring fit-out work take longer depending on specification.' },
        },
        {
          '@type': 'Question',
          name: 'Is parking included?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, free parking is included for tenants and visitors at all DBV spaces. EV charging points are available in the main car park.' },
        },
        {
          '@type': 'Question',
          name: 'Can I see the space before committing?',
          acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. We encourage all prospective tenants to take a site tour before making any decision. Call 01785 711600 or use the contact form to arrange a visit at a time convenient to you.' },
        },
      ],
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'availability-faq-schema';
    script.textContent = JSON.stringify(faq);
    document.head.appendChild(script);
    return () => { const el = document.getElementById('availability-faq-schema'); if (el) el.remove(); };
  }, []);

  const faqs = [
    { q: 'How much does office space cost?', a: 'Office space starts from £12.50 per sq ft. Serviced packages include all utilities, broadband, and reception. Contact us for a personalised quote based on your requirements.' },
    { q: 'What is the minimum lease term?', a: 'Serviced offices from 3 months. Managed offices from 3 months to 10 years. Virtual offices on a monthly rolling basis.' },
    { q: 'How quickly can I move in?', a: 'Serviced offices are move-in ready — once terms are agreed, typically within a few days. Managed suites requiring fit-out work take longer depending on specification.' },
    { q: 'Is parking included?', a: 'Yes, free parking is included for tenants and visitors. EV charging points are available in the main car park.' },
    { q: 'Can I view the space first?', a: 'Yes — we strongly encourage a site visit before committing. Call 01785 711600 or use the contact form to arrange a tour at your convenience.' },
  ];

  const [open, setOpen] = React.useState(null);

  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-paper)' }}>
      <div className="container" style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionHead
          eyebrow="Common questions"
          italic="quick answers"
          title="Frequently asked questions."
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid var(--color-rule)' : 0 }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: '100%', textAlign: 'left', background: open === i ? 'var(--dbv-cream-warm)' : 'transparent',
                border: 0, padding: '22px 28px', cursor: 'pointer',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
              }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--dbv-forest)', fontWeight: 500, lineHeight: 1.2 }}>{f.q}</span>
                <span style={{ color: 'var(--dbv-sage)', flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}>
                  <Icon name="chevronDown" size={18} stroke={2} />
                </span>
              </button>
              {open === i && (
                <div style={{ padding: '0 28px 22px', fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.6, color: 'var(--dbv-graphite)' }}>
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AvailabilityPage() {
  return (
    <div data-screen-label="Availability">
      <PageHero
        eyebrow="Office space"
        title="Current availability."
        italic="from one desk to ten thousand square feet."
        subtitle="We regularly have serviced offices, managed suites, virtual offices, and commercial space available across our eight heritage buildings. Availability changes frequently — contact us for confirmed current units."
      >
        <div className="dbv-btn-row" style={{ marginTop: 28 }}>
          <a href="tel:01785711600" className="btn btn--primary btn--lg">
            <Icon name="phone" size={14} /> 01785 711600
          </a>
          <PageLink to="contact" className="btn btn--ghost btn--lg">
            Send an Enquiry <Icon name="arrowRight" size={14} />
          </PageLink>
        </div>
      </PageHero>
      <AvailabilityNotice />
      <SpaceTypeTabs />
      <WhyRentHere />
      <AvailabilityFaqSection />
      <AvailabilityHeroBanner />
    </div>
  );
}

window.PAGES_REGISTRY = window.PAGES_REGISTRY || {};
window.PAGES_REGISTRY.availability = AvailabilityPage;
