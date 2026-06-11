// Homepage — second half: Why DBV, directory teaser, testimonials, news, CTA banner.

// ---------- WHY DBV — 6 tile grid on forest ----------
const WHY_TILES = [
  { icon: 'building', title: 'Space',      eyebrow: '200–10,000 sq ft',  body: 'From a single serviced desk to a 10,000 sq ft restored barn. From £12.50 /sq ft, fitted to your specification.' },
  { icon: 'trees',    title: 'Location',   eyebrow: '5 min · M6 J13',    body: 'A countryside setting on 25 acres of Staffordshire — but four miles from junction 13 of the M6 and the M6 Toll.' },
  { icon: 'shield',   title: 'Security',   eyebrow: 'Always covered',    body: 'Site-wide CCTV, WiFi door-access cards across every building, manned reception, and 24/7 monitored alarms.' },
  { icon: 'leaf',     title: 'Comfort',    eyebrow: 'Estate facilities', body: 'Full air-conditioning, kitchen facilities in every building, disabled access throughout, and ground-source heating.' },
  { icon: 'wifi',     title: 'Technology', eyebrow: 'Plug & work',       body: 'Broadband internet, PBX phones, VPN back to head office, leased lines on request, full IT support from the DBV helpdesk.' },
  { icon: 'user',     title: 'Community',  eyebrow: 'A real village',    body: 'On-site childcare at SmartStart 300 yards away, members\' Discount Club, business networking and a working courtyard restaurant.' },
];

function WhyDBV() {
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)' }}>
      <div className="container">
        <SectionHead
          dark
          eyebrow="Why DBV"
          italic="bring a laptop, we'll do the rest"
          title="Six reasons businesses move here — and stay."
          subtitle="Every space includes the village. From fibre internet and PBX phones to a manned reception and a restaurant in the courtyard."
        />
        <div className="dbv-grid-3" style={{
          border: '1px solid rgba(245,240,232,.10)',
          borderRight: 0, borderBottom: 0, borderRadius: 4, overflow: 'hidden',
        }}>
          {WHY_TILES.map(t => (
            <div key={t.title} style={{
              padding: '36px 32px',
              borderRight: '1px solid rgba(245,240,232,.10)',
              borderBottom: '1px solid rgba(245,240,232,.10)',
              display: 'flex', flexDirection: 'column', gap: 14,
              transition: 'background .25s var(--ease-out)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,240,232,.04)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                border: '1px solid var(--dbv-stone)', color: 'var(--dbv-stone)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={t.icon} size={22} stroke={1.4} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--dbv-stone)', fontWeight: 600 }}>{t.eyebrow}</div>
                <h3 style={{ margin: '6px 0 0', fontFamily: 'var(--font-serif)', fontSize: 26, color: 'var(--dbv-cream)', fontWeight: 500, lineHeight: 1.1 }}>{t.title}</h3>
              </div>
              <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.6, color: 'rgba(245,240,232,.78)' }}>{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- DIRECTORY TEASER ----------
function DirectoryTeaser() {
  const { navigate } = useRouter();
  const [query, setQuery] = React.useState('');
  const SECTORS = ['All', 'Financial', 'Construction', 'Health & Beauty', 'Technology', 'Education', 'Media', 'Property'];
  const [active, setActive] = React.useState('All');
  const onSubmit = (e) => {
    e.preventDefault();
    window.HEADER_SEARCH_QUERY = query.trim();
    if (active !== 'All') window.HEADER_SEARCH_CATEGORY = active;
    navigate('directory');
  };
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-cream-warm)' }}>
      <div className="container dbv-grid-aside" style={{ gap: 64, alignItems: 'center' }}>
        <div>
          <span className="eyebrow">The community</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 52,
            lineHeight: 1.05, letterSpacing: '-0.01em',
            color: 'var(--dbv-forest)', margin: '14px 0 20px',
          }}>
            Find a business at DBV.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--dbv-graphite)', margin: '0 0 28px', maxWidth: 480 }}>
            Ninety-plus businesses — financial planners, software houses, construction firms, fostering agencies, a fire-safety consultancy and a working restaurant. Browse by sector or search the directory.
          </p>
          <form onSubmit={onSubmit} style={{
            background: 'var(--dbv-paper)', border: '1px solid var(--color-border)',
            borderRadius: 4, padding: 6, display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 4px 12px rgba(28,56,41,.08)', marginBottom: 18,
          }}>
            <span style={{ color: 'var(--dbv-sage)', paddingLeft: 12, display: 'inline-flex' }}>
              <Icon name="search" size={18} />
            </span>
            <input
              placeholder="Search business name, sector, or keyword…"
              value={query} onChange={e => setQuery(e.target.value)}
              style={{ flex: 1, border: 0, outline: 0, background: 'transparent', fontFamily: 'var(--font-sans)', fontSize: 15, padding: '12px 4px', color: 'var(--dbv-charcoal)' }}
            />
            <button type="submit" className="btn btn--primary" style={{ padding: '12px 22px' }}>Search</button>
          </form>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
            {SECTORS.map(s => (
              <button key={s} onClick={() => setActive(s)}
                style={{
                  fontFamily: 'var(--font-sans)', fontSize: 12, fontWeight: 500,
                  letterSpacing: '0.04em',
                  padding: '8px 14px', borderRadius: 999, cursor: 'pointer',
                  background: active === s ? 'var(--dbv-forest)' : 'transparent',
                  color: active === s ? 'var(--dbv-cream)' : 'var(--dbv-forest)',
                  border: active === s ? '1px solid var(--dbv-forest)' : '1px solid var(--color-border)',
                  transition: 'all .15s',
                }}>{s}</button>
            ))}
          </div>
          {/* Fraud warning note */}
          <div style={{
            background: 'rgba(180,138,62,.10)', border: '1px solid rgba(180,138,62,.30)',
            padding: '14px 18px', borderRadius: 4, display: 'flex', gap: 12, alignItems: 'flex-start',
          }}>
            <span style={{ color: 'var(--color-warning)', flexShrink: 0, marginTop: 2 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.86a2 2 0 0 1 3.4 0l7.7 12.79a2 2 0 0 1-1.7 3H4.3a2 2 0 0 1-1.7-3Z"/></svg>
            </span>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.5, color: 'var(--dbv-charcoal)' }}>
              <strong style={{ color: 'var(--dbv-forest)' }}>Fraud notice:</strong> some businesses may falsely claim a DBV address. Verify any tenant through this official directory.
              {' '}<button onClick={() => navigate('contact')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'var(--color-warning)', borderBottom: '1px solid currentColor', fontFamily: 'var(--font-sans)', fontSize: 13 }}>Report a concern →</button>
            </div>
          </div>
        </div>
        {/* Visual side — illustrated directory card stack */}
        <DirectoryStack />
      </div>
    </section>
  );
}

function DirectoryStack() {
  const cards = [
    { name: 'Lonsdale Wealth Management', loc: 'Lodge 12b · Butterfly House', tag: 'Financial' },
    { name: 'Target Fire Systems',        loc: 'Log Cabin 3',                tag: 'Fire safety' },
    { name: 'The Courtyard Restaurant',   loc: 'Between Barn 4 & 7',         tag: 'Hospitality' },
  ];
  return (
    <div style={{ position: 'relative', height: 460 }}>
      {cards.map((c, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: 30 + i * 76, left: 40 + i * 30, right: 0 - i * 10,
          background: 'var(--dbv-paper)',
          padding: '20px 24px', borderRadius: 6,
          border: '1px solid var(--color-border)',
          boxShadow: '0 14px 32px rgba(28,56,41,.14)',
          transform: `rotate(${(i - 1) * -1.5}deg)`,
          zIndex: cards.length - i,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 6 }}>
            <h4 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--dbv-forest)', fontWeight: 500, lineHeight: 1.1 }}>{c.name}</h4>
            <span style={{
              fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 600,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              background: 'var(--dbv-sage-soft)', color: 'var(--dbv-forest)',
              padding: '4px 8px', borderRadius: 2, flexShrink: 0,
            }}>{c.tag}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-mist)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon name="mapPin" size={12} /> {c.loc}
          </div>
          <div style={{ borderTop: '1px solid var(--color-rule)', marginTop: 14, paddingTop: 12, fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.10em', textTransform: 'uppercase', color: 'var(--dbv-sage)', fontWeight: 600 }}>
            View profile →
          </div>
        </div>
      ))}
      <div style={{
        position: 'absolute', bottom: 0, left: 60,
        fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 16, color: 'var(--dbv-mist)',
      }}>… and 90+ more on the directory.</div>
    </div>
  );
}

// ---------- TESTIMONIALS ----------
const TESTIMONIALS = [
  {
    quote: "We've grown from a two-desk serviced unit into a leased suite over four years — and never had a single reason to move off the park.",
    name: 'Lisa Luck', role: 'Charterhouse Financial Planning', location: 'Log Cabin 2B',
  },
  {
    quote: "The reception team are the first impression our clients get of us. They've never let us down. That matters more than any amount of square footage.",
    name: 'Phil McGuinness', role: 'ATG Airports', location: 'Lodge 13A',
  },
  {
    quote: "Eight buildings, full fibre, a courtyard restaurant — and twenty-five minutes from the centre of Birmingham. We don't know what more we'd ask for.",
    name: 'Soloman Kidd-Smithers', role: 'KS Construction Group', location: 'Barn 7',
  },
];

function Testimonials() {
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-cream)' }}>
      <div className="container">
        <SectionHead
          eyebrow="What tenants say"
          italic="in their own words"
          title="A small village. A long memory."
        />
        <div className="dbv-grid-3" style={{ gap: 28 }}>
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} style={{
              background: 'var(--dbv-paper)', margin: 0,
              padding: '36px 32px', borderRadius: 6,
              boxShadow: '0 6px 18px rgba(28,56,41,.08)',
              display: 'flex', flexDirection: 'column',
              position: 'relative',
            }}>
              <span style={{
                position: 'absolute', top: -8, left: 24,
                fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                fontSize: 84, lineHeight: 1, color: 'var(--dbv-stone)',
              }}>"</span>
              <blockquote style={{
                margin: '20px 0 24px', padding: 0,
                fontFamily: 'var(--font-serif)', fontStyle: 'italic',
                fontSize: 20, lineHeight: 1.4, color: 'var(--dbv-forest)',
              }}>{t.quote}</blockquote>
              <figcaption style={{
                marginTop: 'auto', paddingTop: 18,
                borderTop: '1px solid var(--color-rule)',
              }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--dbv-forest)', fontWeight: 600 }}>{t.name}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)', marginTop: 2 }}>{t.role} · {t.location}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- NEWS PREVIEW ----------
const NEWS_ITEMS = [
  { date: 'April 2026', cat: 'Site news',  title: 'Barn 4 first-floor refurbishment now complete', excerpt: 'The Office E suite — 1,200 sq ft on the first floor of Barn 4 — has been fully refurbished and is now available on managed terms.' },
  { date: 'March 2026', cat: 'Community',  title: 'Discount Club partners expanded for Q2', excerpt: 'Six new local providers have joined the members-only Discount Club: a print shop, two cafés, an MOT centre, and two physiotherapists.' },
  { date: 'Feb 2026',   cat: 'Awards',     title: 'Rural Business of the Year — shortlisted', excerpt: 'For the third consecutive year, DBV has been shortlisted at the Midlands Rural Business Awards. Result announced in May.' },
];

function NewsPreview() {
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-paper)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, gap: 24, flexWrap: 'wrap' }}>
          <div>
            <span className="eyebrow">Latest from the village</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 48, lineHeight: 1.05, letterSpacing: '-0.01em', color: 'var(--dbv-forest)', margin: '12px 0 0' }}>
              DBV news.
            </h2>
          </div>
          <PageLink to="community" className="link-italic">All news →</PageLink>
        </div>
        <div className="dbv-grid-3" style={{ gap: 28 }}>
          {NEWS_ITEMS.map((n, i) => (
            <PageLink key={i} to="community" style={{ display: 'block', textDecoration: 'none' }}>
              <article style={{
                background: 'var(--dbv-cream-warm)', borderRadius: 6, overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
                transition: 'transform .25s, box-shadow .25s',
                boxShadow: '0 4px 12px rgba(28,56,41,.06)',
                height: '100%',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 14px 32px rgba(28,56,41,.14)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(28,56,41,.06)'; }}>
                <div className="grain" style={{
                  height: 180,
                  background: `linear-gradient(160deg, ${['#7A9B76', '#C8B89A', '#6E8C68'][i]} 0%, ${['#1C3829', '#7A5E3E', '#2A4D38'][i]} 100%)`,
                  position: 'relative',
                }}>
                  <span style={{
                    position: 'absolute', top: 14, left: 14,
                    fontFamily: 'var(--font-sans)', fontSize: 10, fontWeight: 600,
                    letterSpacing: '0.18em', textTransform: 'uppercase',
                    background: 'var(--dbv-cream)', color: 'var(--dbv-forest)',
                    padding: '5px 10px', borderRadius: 2,
                  }}>{n.cat}</span>
                </div>
                <div style={{ padding: '24px 26px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dbv-sage)', fontWeight: 600 }}>{n.date}</div>
                  <h3 style={{ margin: '8px 0 12px', fontFamily: 'var(--font-serif)', fontSize: 22, lineHeight: 1.2, color: 'var(--dbv-forest)', fontWeight: 500 }}>{n.title}</h3>
                  <p style={{ margin: '0 0 18px', fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: 1.55, color: 'var(--dbv-graphite)' }}>{n.excerpt}</p>
                  <span style={{ marginTop: 'auto', fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600, letterSpacing: '0.10em', textTransform: 'uppercase', color: 'var(--dbv-forest)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>Read more <Icon name="arrowRight" size={12} stroke={2} /></span>
                </div>
              </article>
            </PageLink>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- CTA BANNER ----------
function HomeCtaBanner() {
  const { navigate } = useRouter();
  return (
    <section style={{ padding: '104px 0', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `repeating-linear-gradient(45deg, transparent 0 16px, rgba(245,240,232,.04) 16px 17px)`,
        pointerEvents: 'none',
      }} />
      <div className="container dbv-grid-wide-left" style={{ gap: 64, alignItems: 'center', position: 'relative' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--dbv-stone)' }}>Make the move</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)', fontWeight: 500,
            fontSize: 64, lineHeight: 1.0, letterSpacing: '-0.018em',
            color: 'var(--dbv-cream)', margin: '14px 0 22px',
          }}>
            Ready to make the move?
          </h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 22, lineHeight: 1.4, color: 'rgba(245,240,232,.85)', margin: '0 0 0', maxWidth: 620 }}>
            Our service is what makes us stand out in a crowded market. Whatever your requirement, DBV has the resources to meet your need.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
          <button onClick={() => navigate('contact')} className="btn btn--secondary btn--lg" style={{ width: '100%', justifyContent: 'space-between' }}>
            Get in Touch <Icon name="arrowRight" size={14} stroke={2} />
          </button>
          <button onClick={() => navigate('location')} className="btn btn--ghost-light btn--lg" style={{ width: '100%', justifyContent: 'space-between' }}>
            View Our Location <Icon name="mapPin" size={14} stroke={1.8} />
          </button>
          <PageLink to="sitemap" style={{
            fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 17,
            color: 'var(--dbv-stone)', borderBottom: '1px solid var(--dbv-stone)',
            paddingBottom: 1, marginTop: 8,
          }}>Or explore the interactive site map →</PageLink>
        </div>
      </div>
    </section>
  );
}

// ---------- GOOGLE REVIEWS PLACEHOLDER ----------
// TODO: Replace placeholder data with live Google Reviews embed or API data.
// Options: Google Places API (requires API key), Elfsight widget (paid),
// or manual update of GOOGLE_REVIEWS array below.
// Your Google Maps listing: https://maps.app.goo.gl/DKtxkwqPUQkyYDya8

const GOOGLE_REVIEWS = [
  {
    name: 'James T.',
    date: 'December 2024',
    rating: 5,
    body: 'Outstanding location and facilities. The reception team makes every visitor feel welcome. Highly recommend for any growing business.',
    // PLACEHOLDER — replace with real review
  },
  {
    name: 'Sarah M.',
    date: 'October 2024',
    rating: 5,
    body: 'We moved here two years ago and have never looked back. The grounds are beautiful, the broadband is fast, and the community is genuine.',
    // PLACEHOLDER — replace with real review
  },
  {
    name: 'David K.',
    date: 'August 2024',
    rating: 5,
    body: 'Excellent meeting room facilities at a fair price. Our clients are always impressed by the setting. Couldn\'t ask for more.',
    // PLACEHOLDER — replace with real review
  },
];

function StarRating({ count = 5 }) {
  return (
    <span className="review-stars" aria-label={`${count} out of 5 stars`} style={{ display: 'inline-flex', gap: 2, color: '#F8B400' }}>
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </span>
  );
}

function GoogleReviews() {
  return (
    <section style={{ padding: '88px 0', background: 'var(--dbv-cream-warm)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, gap: 24, flexWrap: 'wrap' }}>
          <div>
            <span className="eyebrow">Google Reviews</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 48, lineHeight: 1.05, letterSpacing: '-0.01em', color: 'var(--dbv-forest)', margin: '12px 0 6px' }}>
              What people are saying.
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <StarRating count={5} />
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-graphite)' }}>
                5.0 on Google
                {/* PLACEHOLDER — update with real rating and review count */}
              </span>
            </div>
          </div>
          <a href="https://maps.app.goo.gl/DKtxkwqPUQkyYDya8" target="_blank" rel="noopener noreferrer"
            className="btn btn--ghost btn--sm"
            style={{ textDecoration: 'none' }}>
            Leave a review <Icon name="externalLink" size={12} />
          </a>
        </div>

        {/* PLACEHOLDER NOTICE — remove once real reviews are in place */}
        <div style={{ background: 'rgba(180,138,62,.10)', border: '1px solid rgba(180,138,62,.30)', padding: '12px 16px', borderRadius: 4, marginBottom: 28, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-charcoal)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="star" size={14} stroke={1.5} />
          <span><strong>Placeholder reviews — </strong>replace the GOOGLE_REVIEWS array in HomeSectionsB.jsx with real customer reviews from your Google Business listing.</span>
        </div>

        <div className="dbv-grid-3" style={{ gap: 24 }}>
          {GOOGLE_REVIEWS.map((r, i) => (
            <article key={i} className="review-card" style={{
              background: 'var(--dbv-paper)', borderRadius: 6, padding: '28px 28px 24px',
              boxShadow: '0 4px 14px rgba(28,56,41,.07)',
              border: '1px solid var(--color-border)',
              display: 'flex', flexDirection: 'column', gap: 14,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div>
                  <StarRating count={r.rating} />
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, color: 'var(--dbv-mist)', marginTop: 6, letterSpacing: '0.10em' }}>{r.date}</div>
                </div>
                {/* Google G icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google" role="img">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <blockquote style={{ margin: 0, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 17, lineHeight: 1.45, color: 'var(--dbv-forest)' }}>
                "{r.body}"
              </blockquote>
              <figcaption style={{ fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-graphite)', fontWeight: 600, marginTop: 'auto' }}>
                {r.name}
              </figcaption>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.WhyDBV = WhyDBV;
window.DirectoryTeaser = DirectoryTeaser;
window.Testimonials = Testimonials;
window.GoogleReviews = GoogleReviews;
window.NewsPreview = NewsPreview;
window.HomeCtaBanner = HomeCtaBanner;
