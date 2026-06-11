// Footer — adapted from the UI kit to route via the app router.

function AwardSeal({ label, year, kind = 'stone' }) {
  const isStone = kind === 'stone';
  return (
    <div style={{
      width: 72, height: 72, borderRadius: '50%',
      border: isStone ? '1.5px solid var(--dbv-stone)' : '1.5px solid var(--dbv-cream)',
      background: isStone ? 'transparent' : 'var(--dbv-cream)',
      color: isStone ? 'var(--dbv-stone)' : 'var(--dbv-forest)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
    }}>
      <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 8, letterSpacing: '0.10em', opacity: 0.85 }}>{year}</span>
      <span style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 600, lineHeight: 1, marginTop: 2 }}>{label}</span>
    </div>
  );
}

function FooterCol({ title, children }) {
  return (
    <div>
      <div style={{
        fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600,
        letterSpacing: '0.20em', textTransform: 'uppercase',
        color: 'var(--dbv-stone)', marginBottom: 18,
      }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        {children}
      </div>
    </div>
  );
}

function FLink({ to, children }) {
  return (
    <PageLink to={to} style={{
      padding: '5px 0',
      fontFamily: 'var(--font-sans)', fontSize: 14,
      color: 'var(--dbv-cream)',
      borderBottom: '1px solid transparent',
      transition: 'color .2s',
      width: 'fit-content',
    }}>{children}</PageLink>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      className="social-link"
      style={{
        width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(245,240,232,.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'rgba(245,240,232,.70)', textDecoration: 'none',
        transition: 'border-color .2s, color .2s, background .2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--dbv-stone)'; e.currentTarget.style.color = 'var(--dbv-stone)'; e.currentTarget.style.background = 'rgba(200,184,154,.10)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,240,232,.25)'; e.currentTarget.style.color = 'rgba(245,240,232,.70)'; e.currentTarget.style.background = 'transparent'; }}>
      {children}
    </a>
  );
}

function Footer() {
  const { navigate } = useRouter();
  return (
    <footer style={{ background: 'var(--dbv-forest)', color: 'var(--dbv-cream)' }}>
      <div className="container" style={{ padding: '72px 32px 48px' }}>
        <div className="dbv-grid-footer" style={{ gap: 48 }}>
          {/* Brand column */}
          <div>
            <img src="assets/dbv-logo-stacked.png" alt="DBV"
              style={{ height: 96, background: 'var(--dbv-cream)', padding: '8px 14px', borderRadius: 2 }} />
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 19, lineHeight: 1.35, color: 'var(--dbv-cream)', margin: '20px 0 20px', maxWidth: 280 }}>
              Eight restored heritage buildings.<br />One remarkable estate.
            </p>
            {/* Social links */}
            <div className="social-links" style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
              <SocialIcon href="https://www.facebook.com/DunstonBusiness/?locale=en_GB" label="Follow us on Facebook">
                {/* Facebook icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </SocialIcon>
              <SocialIcon href="https://uk.linkedin.com/company/dunstonbusinessvillage" label="Follow us on LinkedIn">
                {/* LinkedIn icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </SocialIcon>
              <SocialIcon href="https://www.instagram.com/dunstoncourtyard/" label="Follow us on Instagram">
                {/* Instagram icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </SocialIcon>
            </div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
              <AwardSeal label="ISO" year="9001" />
              <AwardSeal label="EU" year="ERDF" />
              <AwardSeal label="2026" year="RURAL" kind="cream" />
            </div>
          </div>

          {/* Explore column */}
          <FooterCol title="Explore">
            <FLink to="about">Our story</FLink>
            <FLink to="vision">Our vision</FLink>
            <FLink to="spaces">All spaces</FLink>
            <FLink to="availability">Current availability</FLink>
            <FLink to="meetingrooms">Meeting rooms</FLink>
            <FLink to="amenities">Amenities</FLink>
            <FLink to="location">Find us</FLink>
            <FLink to="community">DBV news</FLink>
            <FLink to="contact">Book a viewing</FLink>
          </FooterCol>

          {/* For tenants column */}
          <FooterCol title="For tenants">
            <FLink to="directory">Business search</FLink>
            <FLink to="sitemap">Interactive site map</FLink>
            <FLink to="community">Community</FLink>
            <FLink to="amenities">Discount club</FLink>
            <FLink to="community">Tenders &amp; vacancies</FLink>
            <FLink to="amenities">Reception</FLink>
            <a href="https://forum.dunstonbusinessvillage.com" target="_blank" rel="noopener noreferrer"
              style={{ padding: '5px 0', fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--dbv-cream)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
              Tenant intranet <Icon name="externalLink" size={11} />
            </a>
          </FooterCol>

          {/* Visit / contact column */}
          <FooterCol title="Visit">
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: 17, lineHeight: 1.5, color: 'var(--dbv-cream)', margin: '0 0 16px' }}>
              Woodland Lodge<br />Stafford Rd, Penkridge<br />Stafford, ST18 9AB
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--dbv-stone)' }}>
              <a href="tel:01785711600" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--dbv-stone)', textDecoration: 'none' }}>
                <Icon name="phone" size={13} /> 01785 711600
              </a>
              <a href="mailto:enquiries@dbv.co.uk" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--dbv-stone)', textDecoration: 'none' }}>
                <Icon name="mail" size={13} /> enquiries@dbv.co.uk
              </a>
              <a href="https://maps.app.goo.gl/DKtxkwqPUQkyYDya8" target="_blank" rel="noopener noreferrer"
                style={{ color: 'var(--dbv-cream)', borderBottom: '1px solid var(--dbv-stone)', padding: '4px 0', alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 6, fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: 15, textDecoration: 'none' }}>
                <Icon name="mapPin" size={13} /> Open in Google Maps
              </a>
            </div>
          </FooterCol>
        </div>
      </div>

      {/* Legal bar */}
      <div style={{ borderTop: '1px solid rgba(245,240,232,.10)', padding: '24px 0', background: 'var(--dbv-forest-deep)' }}>
        <div className="container" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24,
          fontFamily: 'var(--font-sans)', fontSize: 11, color: 'rgba(245,240,232,.55)',
          letterSpacing: '0.04em', flexWrap: 'wrap',
        }}>
          <span>© 2008–2026 Dunston Business Village Ltd. Company No. 4223216 · VAT 775 9676 54</span>
          <span style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <button onClick={() => navigate('privacy')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'rgba(245,240,232,.55)', fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.04em' }}>Privacy</button>
            <button onClick={() => navigate('cookies')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'rgba(245,240,232,.55)', fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.04em' }}>Cookies</button>
            <button onClick={() => navigate('legal')} style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', color: 'rgba(245,240,232,.55)', fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.04em' }}>Legal notice</button>
            <span>Accessibility</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
