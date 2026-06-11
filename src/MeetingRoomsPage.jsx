// Meeting Rooms page — pricing, booking info, facilities, FAQ schema

const MEETING_ROOMS = [
  {
    id: 'mr-barn3',
    name: 'Meeting Room 3',
    building: 'Barn 3',
    location: 'Next to Post Boxes, Door 11 then turn left',
    capacity: 'Up to 10 people',
    w3w: 'fermented.coiling.outlooks',
    features: ['Broadband internet', 'Projector available', 'Catering available', 'Whiteboard', 'Natural light', 'Ground floor access'],
  },
  {
    id: 'mr-cabin19',
    name: 'Meeting Room 19',
    building: 'Cabin 19',
    location: 'Next to Reception, Door 59 then Door 72',
    capacity: 'Up to 10 people',
    w3w: 'classmate.between.absorbs',
    features: ['Broadband internet', 'Digital screen', 'Catering available', 'Video conferencing ready', 'Adjacent to reception', 'Easy visitor access'],
  },
  {
    id: 'mr-loft',
    name: 'The Loft',
    building: 'Barn 7 — Third Floor',
    location: 'Barn 7 North entrance',
    capacity: 'Up to 40 people',
    w3w: 'aviation.magnets.reseller',
    features: ['Full AV suite', 'Broadband internet', 'Catering available', 'Conference layout', 'Stunning countryside views', 'Ideal for presentations'],
  },
];

const PRICING = [
  {
    id: 'hourly',
    label: 'One Hour',
    price: '£35',
    perUnit: 'per hour',
    description: 'Perfect for quick meetings, client presentations, or catch-ups.',
    features: ['Any available room', 'Broadband included', 'Book via tenant intranet'],
    featured: false,
  },
  {
    id: 'half-day',
    label: 'Half Day',
    price: '£120',
    perUnit: 'up to 4 hours',
    description: 'Ideal for workshops, training sessions, or longer client meetings.',
    features: ['Any available room', 'Broadband included', 'Catering available', 'Projector available', 'Book via tenant intranet'],
    featured: true,
  },
  {
    id: 'full-day',
    label: 'Full Day',
    price: '£170',
    perUnit: 'all day',
    description: 'Board meetings, team days, training programmes, or interviews.',
    features: ['Any available room', 'Broadband included', 'Catering available', 'Projector & IT equipment', 'Full day refreshments option', 'Book via tenant intranet'],
    featured: false,
  },
];

function RoomCard({ room }) {
  const { navigate } = useRouter();
  return (
    <article style={{
      background: 'var(--dbv-paper)', borderRadius: 6, overflow: 'hidden',
      border: '1px solid var(--color-border)',
      boxShadow: '0 6px 18px rgba(28,56,41,.06)',
      display: 'flex', flexDirection: 'column',
      transition: 'box-shadow .25s, transform .25s',
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 18px 48px rgba(28,56,41,.14)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 6px 18px rgba(28,56,41,.06)'; e.currentTarget.style.transform = 'none'; }}>
      {/* Artwork */}
      <div className="grain" style={{
        height: 200, position: 'relative',
        background: 'linear-gradient(160deg, var(--dbv-sage) 0%, var(--dbv-forest) 100%)',
      }}>
        <div style={{ position: 'absolute', top: 16, left: 16 }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', background: 'var(--dbv-cream)', color: 'var(--dbv-forest)', padding: '5px 11px', borderRadius: 2 }}>{room.building}</span>
        </div>
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'rgba(245,240,232,.75)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon name="mapPin" size={12} /> {room.location}
          </div>
        </div>
      </div>
      {/* Content */}
      <div style={{ padding: '24px 26px', flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--dbv-forest)', fontWeight: 500 }}>{room.name}</h3>
          <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-sage)', fontWeight: 600 }}>
            <Icon name="user" size={13} stroke={1.8} /> {room.capacity}
          </div>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {room.features.map((f, i) => (
            <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-graphite)' }}>
              <span style={{ color: 'var(--dbv-sage)', flexShrink: 0, marginTop: 2 }}><Icon name="check" size={13} stroke={2} /></span>{f}
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--color-rule)' }}>
          <button onClick={() => navigate('contact')} className="btn btn--primary btn--sm" style={{ width: '100%', justifyContent: 'center' }}>
            Enquire About This Room
          </button>
        </div>
      </div>
    </article>
  );
}

function PricingCard({ plan }) {
  const { navigate } = useRouter();
  const isFeatured = plan.featured;
  return (
    <div className={`pricing-card${isFeatured ? ' pricing-card--featured' : ''}`}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: isFeatured ? 'var(--dbv-stone)' : 'var(--dbv-sage)', marginBottom: 8 }}>
        {isFeatured ? '★ Most popular' : plan.label}
      </div>
      {isFeatured && <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dbv-stone)', marginTop: -4, marginBottom: 8 }}>{plan.label}</div>}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: 56, fontWeight: 500, lineHeight: 1, color: isFeatured ? 'var(--dbv-cream)' : 'var(--dbv-forest)' }}>{plan.price}</span>
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: isFeatured ? 'rgba(245,240,232,.70)' : 'var(--dbv-mist)', marginBottom: 16 }}>{plan.perUnit}</div>
      <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 16, lineHeight: 1.45, color: isFeatured ? 'rgba(245,240,232,.85)' : 'var(--dbv-graphite)', marginBottom: 20, textAlign: 'center' }}>
        {plan.description}
      </p>
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 28px', textAlign: 'left', width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {plan.features.map((f, i) => (
          <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontFamily: 'var(--font-sans)', fontSize: 13, color: isFeatured ? 'rgba(245,240,232,.85)' : 'var(--dbv-graphite)' }}>
            <span style={{ color: isFeatured ? 'var(--dbv-stone)' : 'var(--dbv-sage)', flexShrink: 0, marginTop: 1 }}><Icon name="check" size={14} stroke={2} /></span>{f}
          </li>
        ))}
      </ul>
      <button onClick={() => navigate('contact')} className={`btn btn--lg ${isFeatured ? 'btn--secondary' : 'btn--primary'}`} style={{ width: '100%', justifyContent: 'center' }}>
        Book This Option <Icon name="arrowRight" size={14} stroke={2} />
      </button>
    </div>
  );
}

function HowToBookSection() {
  const steps = [
    { number: '01', title: 'Log in to the Intranet', body: 'Existing DBV tenants can access the booking system through the DBV Tenant Intranet. Log in with your tenant credentials.' },
    { number: '02', title: 'Select your room & time', body: 'Choose from Meeting Room 3, Meeting Room 19, or The Loft. Select your date, time slot, and duration.' },
    { number: '03', title: 'Add extras', body: 'Book additional services through the intranet — catering, projector hire, IT equipment, and video conferencing.' },
    { number: '04', title: 'Receive your confirmation', body: 'You\'ll receive an instant confirmation. Your clients arrive at your prestigious DBV address — the reception team takes care of the rest.' },
  ];
  const { navigate } = useRouter();
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-cream)' }}>
      <div className="container">
        <SectionHead
          eyebrow="Booking process"
          italic="simple and instant"
          title="Four steps to your perfect meeting."
        />
        <div className="dbv-grid-4" style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden', background: 'var(--dbv-paper)' }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              padding: '36px 28px',
              borderRight: i < 3 ? '1px solid var(--color-border)' : 0,
            }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, color: 'var(--dbv-stone)', fontWeight: 500, lineHeight: 1, marginBottom: 16 }}>{s.number}</div>
              <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--dbv-forest)', fontWeight: 500 }}>{s.title}</h3>
              <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.6, color: 'var(--dbv-graphite)' }}>{s.body}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, padding: 24, background: 'var(--dbv-cream-warm)', borderRadius: 6, border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--dbv-sage)', marginBottom: 6 }}>Not a tenant yet?</div>
            <p style={{ margin: 0, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 17, color: 'var(--dbv-forest)' }}>Non-tenants can also hire our meeting rooms — contact reception to check availability and arrange access.</p>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a href="tel:01785711600" className="btn btn--primary btn--sm"><Icon name="phone" size={13} /> 01785 711600</a>
            <button onClick={() => navigate('contact')} className="btn btn--ghost btn--sm">Send Enquiry</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MeetingRoomsBenefits() {
  const benefits = [
    { icon: 'wifi', title: 'Broadband internet', body: 'High-speed fibre internet available in every meeting room. Bring your own device or use ours.' },
    { icon: 'star', title: 'Projectors & screens', body: 'Ceiling-mounted or portable projectors available on request. The Loft has a full digital AV suite.' },
    { icon: 'leaf', title: 'Catering', body: 'The Courtyard Bar & Restaurant is on-site. Tea, coffee, refreshments, and full catering packages available through the intranet.' },
    { icon: 'shield', title: 'IT equipment', body: 'Adaptors, extension leads, flip charts, whiteboards, and other IT equipment available through reception.' },
    { icon: 'user', title: 'Professional welcome', body: 'The DBV reception team greets your clients at the gate and signs them in. A first impression that reflects well on you.' },
    { icon: 'building', title: 'Heritage setting', body: 'Eight restored 1800s buildings, manicured courtyards, and Cannock Chase views. A meeting space that makes an impression.' },
  ];
  return (
    <section style={{ padding: '88px 0', background: 'var(--dbv-cream-warm)' }}>
      <div className="container">
        <SectionHead
          eyebrow="Everything included"
          italic="all you need, on one site"
          title="Why meet at DBV?"
        />
        <div className="dbv-grid-3" style={{ gap: 0, border: '1px solid var(--color-border)', borderRight: 0, borderBottom: 0, borderRadius: 6, overflow: 'hidden', background: 'var(--dbv-paper)' }}>
          {benefits.map((b, i) => (
            <div key={i} style={{
              padding: '32px 28px',
              borderRight: '1px solid var(--color-border)',
              borderBottom: '1px solid var(--color-border)',
              display: 'flex', gap: 18, alignItems: 'flex-start',
            }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name={b.icon} size={18} stroke={1.4} />
              </div>
              <div>
                <h4 style={{ margin: '0 0 6px', fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--dbv-forest)', fontWeight: 500 }}>{b.title}</h4>
                <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.6, color: 'var(--dbv-graphite)' }}>{b.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeetingRoomsFaq() {
  // Inject FAQ schema
  React.useEffect(() => {
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How much does it cost to hire a meeting room at Dunston Business Village?',
          acceptedAnswer: { '@type': 'Answer', text: 'Meeting room hire at DBV costs £35 per hour, £120 for a half day, or £170 for a full day. Catering, projectors, and IT equipment are available as add-ons.' },
        },
        {
          '@type': 'Question',
          name: 'How do I book a meeting room at DBV?',
          acceptedAnswer: { '@type': 'Answer', text: 'DBV tenants book meeting rooms through the DBV Tenant Intranet. Non-tenants and external visitors should contact reception on 01785 711600 or email enquiries@dbv.co.uk.' },
        },
        {
          '@type': 'Question',
          name: 'How many people can the meeting rooms hold?',
          acceptedAnswer: { '@type': 'Answer', text: 'Meeting Room 3 and Meeting Room 19 comfortably hold up to 10 people. The Loft conference suite on the third floor of Barn 7 accommodates up to 40 delegates.' },
        },
        {
          '@type': 'Question',
          name: 'Is catering available for meetings at DBV?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes. Catering is available through the DBV intranet booking system. The on-site Courtyard Bar & Restaurant also provides refreshments, lunches, and full catering packages.' },
        },
        {
          '@type': 'Question',
          name: 'Is there parking for meeting room guests?',
          acceptedAnswer: { '@type': 'Answer', text: 'Yes, free visitor parking is available on site. EV charging points are in the main car park. The site is five minutes from Junction 13 of the M6.' },
        },
      ],
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'meeting-rooms-faq-schema';
    script.textContent = JSON.stringify(faq);
    document.head.appendChild(script);
    return () => { const el = document.getElementById('meeting-rooms-faq-schema'); if (el) el.remove(); };
  }, []);

  const faqs = [
    { q: 'How do I book a meeting room?', a: 'DBV tenants book via the Tenant Intranet. Non-tenants should call 01785 711600 or email enquiries@dbv.co.uk to check availability and arrange access.' },
    { q: 'Can non-tenants hire the meeting rooms?', a: 'Yes. Non-tenants and external companies can hire any of our meeting rooms. Contact reception to check availability and arrange visitor access.' },
    { q: 'What\'s the maximum capacity?', a: 'Meeting Room 3 and Meeting Room 19 hold up to 10 people. The Loft conference suite in Barn 7 accommodates up to 40 delegates.' },
    { q: 'Is catering available?', a: 'Yes — catering can be ordered through the booking system. The on-site Courtyard Bar & Restaurant provides refreshments, lunches, and bespoke catering packages.' },
    { q: 'Is there parking for guests?', a: 'Yes. Free visitor parking is available. EV charging points are in the main car park. The site is 5 minutes from M6 Junction 13.' },
    { q: 'Can I arrange video conferencing?', a: 'Yes. All rooms have broadband internet. Meeting Room 19 and The Loft have video conferencing capability. Additional AV equipment is available on request.' },
  ];
  const [open, setOpen] = React.useState(null);
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-paper)' }}>
      <div className="container" style={{ maxWidth: 860, margin: '0 auto' }}>
        <SectionHead
          eyebrow="FAQs"
          italic="quick answers"
          title="Meeting rooms — common questions."
        />
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid var(--color-rule)' : 0 }}>
              <button onClick={() => setOpen(open === i ? null : i)} style={{
                width: '100%', textAlign: 'left', background: open === i ? 'var(--dbv-cream-warm)' : 'transparent',
                border: 0, padding: '20px 28px', cursor: 'pointer',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16,
              }}>
                <span style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--dbv-forest)', fontWeight: 500 }}>{f.q}</span>
                <span style={{ color: 'var(--dbv-sage)', flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}>
                  <Icon name="chevronDown" size={18} stroke={2} />
                </span>
              </button>
              {open === i && (
                <div style={{ padding: '0 28px 20px', fontFamily: 'var(--font-sans)', fontSize: 15, lineHeight: 1.6, color: 'var(--dbv-graphite)' }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeetingRoomsCtaBanner() {
  const { navigate } = useRouter();
  return (
    <section style={{ padding: '96px 0', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(45deg, transparent 0 16px, rgba(245,240,232,.04) 16px 17px)`, pointerEvents: 'none' }} />
      <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
        <span className="eyebrow" style={{ color: 'var(--dbv-stone)' }}>Ready to book?</span>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 52, lineHeight: 1.05, color: 'var(--dbv-cream)', margin: '16px 0 20px', letterSpacing: '-0.01em' }}>
          Let's find the right room for you.
        </h2>
        <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 20, lineHeight: 1.4, color: 'rgba(245,240,232,.85)', margin: '0 0 36px', maxWidth: 640, marginLeft: 'auto', marginRight: 'auto' }}>
          Call us, send a message, or — if you're already a tenant — book directly through the intranet.
        </p>
        <div className="dbv-btn-row" style={{ justifyContent: 'center' }}>
          <a href="tel:01785711600" className="btn btn--secondary btn--lg">
            <Icon name="phone" size={14} /> 01785 711600
          </a>
          <button onClick={() => navigate('contact')} className="btn btn--ghost-light btn--lg">
            Send an Enquiry <Icon name="arrowRight" size={14} />
          </button>
        </div>
        <div style={{ marginTop: 24 }}>
          <a href="https://forum.dunstonbusinessvillage.com" target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'var(--dbv-stone)', borderBottom: '1px solid var(--dbv-stone)', paddingBottom: 1, textDecoration: 'none' }}>
            Existing tenants: book via the DBV Intranet →
          </a>
        </div>
      </div>
    </section>
  );
}

function MeetingRoomsPage() {
  const { navigate } = useRouter();
  return (
    <div data-screen-label="Meeting Rooms">
      <PageHero
        eyebrow="Meeting rooms"
        title="Professional meeting rooms for hire."
        italic="in a heritage countryside setting."
        subtitle="Three fully-equipped meeting spaces — from intimate 10-person rooms to a 40-delegate conference suite. Broadband, projectors, catering, and a professional reception team included."
      >
        <div style={{ display: 'flex', gap: 28, marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--color-rule)', maxWidth: 760, flexWrap: 'wrap' }}>
          <MetricStat number="3" unit="rooms" label="To choose from" />
          <MetricStat number="40" unit="max" label="Largest room capacity" />
          <MetricStat number="£35" unit="/hour" label="Hourly rate from" />
          <MetricStat number="24/7" unit="" label="Site access" />
        </div>
      </PageHero>

      {/* Pricing */}
      <section style={{ padding: '104px 0', background: 'var(--dbv-cream)' }}>
        <div className="container">
          <SectionHead
            eyebrow="Pricing"
            italic="clear and straightforward"
            title="Simple meeting room pricing."
            subtitle="No hidden fees. Book by the hour, half day, or full day. Additional services available through the intranet booking system."
          />
          <div className="dbv-grid-3" style={{ gap: 24 }}>
            {PRICING.map(p => <PricingCard key={p.id} plan={p} />)}
          </div>
          <p style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 14, color: 'var(--dbv-mist)', marginTop: 18 }}>
            Prices shown are per room. Catering, projector hire, and IT equipment are available as additional services. Contact reception for group rates on The Loft.
          </p>
        </div>
      </section>

      {/* The rooms */}
      <section style={{ padding: '104px 0', background: 'var(--dbv-paper)' }}>
        <div className="container">
          <SectionHead
            eyebrow="The rooms"
            italic="choose your space"
            title="Three rooms across the estate."
            subtitle="From the intimate boardroom feel of Meeting Room 3 to the 40-delegate Loft in Barn 7 — a room for every kind of meeting."
          />
          <div className="dbv-grid-3" style={{ gap: 24 }}>
            {MEETING_ROOMS.map(r => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>

      <HowToBookSection />
      <MeetingRoomsBenefits />
      <MeetingRoomsFaq />
      <MeetingRoomsCtaBanner />
    </div>
  );
}

window.PAGES_REGISTRY = window.PAGES_REGISTRY || {};
window.PAGES_REGISTRY.meetingrooms = MeetingRoomsPage;
