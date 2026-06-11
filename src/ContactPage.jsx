// Contact page — form + details + bottom banner.

// ============================================================
// FORM SUBMISSION — SETUP REQUIRED
// ============================================================
// Currently uses a mailto: fallback which opens the user's email client.
// For a proper server-side form submission, choose one of:
//
// Option A — Formspree (free up to 50 submissions/month):
//   1. Sign up at https://formspree.io
//   2. Create a new form for adrian@dunstonbusinessvillage.com
//   3. Copy your form endpoint, e.g. "https://formspree.io/f/XXXXXX"
//   4. Replace FORMSPREE_ENDPOINT below with your endpoint
//   5. Change FORM_PROVIDER to 'formspree'
//
// Option B — EmailJS (free up to 200 submissions/month):
//   1. Sign up at https://www.emailjs.com
//   2. Connect your email service and create a template
//   3. Add the EmailJS SDK script to index.html (see their docs)
//   4. Fill in EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY
//   5. Change FORM_PROVIDER to 'emailjs'
// ============================================================

const FORM_PROVIDER = 'mailto'; // Change to 'formspree' or 'emailjs' when configured
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/REPLACE_WITH_YOUR_ENDPOINT'; // TODO
const EMAILJS_SERVICE_ID = 'REPLACE_WITH_SERVICE_ID';   // TODO
const EMAILJS_TEMPLATE_ID = 'REPLACE_WITH_TEMPLATE_ID'; // TODO
const EMAILJS_PUBLIC_KEY = 'REPLACE_WITH_PUBLIC_KEY';   // TODO
const CONTACT_EMAIL = 'adrian@dunstonbusinessvillage.com';

function ContactForm() {
  const [data, setData] = React.useState({
    name: '', company: '', email: '', phone: '',
    enquiry: 'Office Space Enquiry', size: '500–2,000 sq ft',
    message: '',
    gdprConsent: false,
  });
  const [errors, setErrors] = React.useState({});
  const [submitted, setSubmitted] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const set = (k, v) => setData(d => ({ ...d, [k]: v }));

  const validate = () => {
    const e = {};
    if (!data.name.trim()) e.name = 'Please tell us your name.';
    if (!data.email.trim()) e.email = 'We need an email address to reply.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "That doesn't look quite right.";
    if (!data.message.trim()) e.message = 'Tell us a little about your enquiry.';
    if (!data.gdprConsent) e.gdprConsent = 'Please confirm you agree before sending.';
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);

    if (FORM_PROVIDER === 'formspree') {
      // Formspree submission
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: data.name, company: data.company, email: data.email,
            phone: data.phone, enquiry: data.enquiry, size: data.size, message: data.message,
          }),
        });
        if (res.ok) { setSubmitted(true); }
        else { setErrors({ _form: 'Something went wrong. Please call 01785 711600 or email us directly.' }); }
      } catch (err) {
        setErrors({ _form: 'Could not send. Please call 01785 711600 or email us directly.' });
      }

    } else if (FORM_PROVIDER === 'emailjs') {
      // EmailJS submission — requires emailjs-com SDK loaded in index.html
      try {
        await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          from_name: data.name, from_company: data.company,
          from_email: data.email, from_phone: data.phone,
          enquiry_type: data.enquiry, office_size: data.size, message: data.message,
        }, EMAILJS_PUBLIC_KEY);
        setSubmitted(true);
      } catch (err) {
        setErrors({ _form: 'Could not send. Please call 01785 711600 or email us directly.' });
      }

    } else {
      // Mailto fallback — opens the user's email client with pre-filled fields
      const subject = encodeURIComponent(`Website Enquiry — ${data.enquiry} — ${data.name}`);
      const body = encodeURIComponent(
        `Name: ${data.name}\n` +
        `Company: ${data.company || 'N/A'}\n` +
        `Email: ${data.email}\n` +
        `Phone: ${data.phone || 'N/A'}\n` +
        `Enquiry type: ${data.enquiry}\n` +
        (data.enquiry === 'Office Space Enquiry' ? `Office size: ${data.size}\n` : '') +
        `\nMessage:\n${data.message}`
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setSubmitted(true);
    }

    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div style={{
        background: 'var(--dbv-forest)', color: 'var(--dbv-cream)',
        padding: '56px 56px', borderRadius: 6,
        textAlign: 'center',
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          background: 'var(--dbv-stone)', color: 'var(--dbv-forest)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24,
        }}>
          <Icon name="check" size={32} stroke={2.5} />
        </div>
        <h3 style={{ margin: '0 0 12px', fontFamily: 'var(--font-serif)', fontSize: 32, fontWeight: 500 }}>Thank you, {data.name.split(' ')[0]}.</h3>
        <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'var(--dbv-stone)', margin: '0 0 20px' }}>
          {FORM_PROVIDER === 'mailto'
            ? 'Your email client should have opened with a pre-filled message. If not, please email us directly.'
            : 'Your enquiry is with us. We answer all messages within one business day.'}
        </p>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'rgba(245,240,232,.7)', margin: '0 0 20px' }}>
          {FORM_PROVIDER === 'mailto'
            ? <>Or call us on <strong>01785 711600</strong> weekdays 9–5.</>
            : <>We'll be in touch on <strong>{data.email}</strong>. If it's urgent, call 01785 711600 weekdays 9–5.</>}
        </p>
        {FORM_PROVIDER === 'mailto' && (
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn--secondary btn--sm" style={{ textDecoration: 'none', display: 'inline-flex' }}>
            Email us directly
          </a>
        )}
      </div>
    );
  }

  const showSizeField = data.enquiry === 'Office Space Enquiry';

  return (
    <form onSubmit={onSubmit} noValidate style={{
      background: 'var(--dbv-paper)', borderRadius: 6,
      border: '1px solid var(--color-border)',
      padding: '40px 44px',
      boxShadow: '0 6px 18px rgba(28,56,41,.08)',
    }}>
      {errors._form && (
        <div style={{ background: 'rgba(192,48,36,.08)', border: '1px solid rgba(192,48,36,.25)', padding: '12px 16px', borderRadius: 4, marginBottom: 20, fontFamily: 'var(--font-sans)', fontSize: 13, color: 'var(--color-danger)' }}>
          {errors._form}
        </div>
      )}
      <div className="dbv-grid-2" style={{ gap: 20, marginBottom: 20 }}>
        <Field label="Full name" required error={errors.name}>
          <input type="text" className="field-input" placeholder="Jane Smith" value={data.name} onChange={e => set('name', e.target.value)} autoComplete="name" />
        </Field>
        <Field label="Company name">
          <input type="text" className="field-input" placeholder="Acme Ltd" value={data.company} onChange={e => set('company', e.target.value)} autoComplete="organization" />
        </Field>
        <Field label="Email address" required error={errors.email}>
          <input type="email" className="field-input" placeholder="jane@example.com" value={data.email} onChange={e => set('email', e.target.value)} autoComplete="email" />
        </Field>
        <Field label="Phone number">
          <input type="tel" className="field-input" placeholder="01785 000000" value={data.phone} onChange={e => set('phone', e.target.value)} autoComplete="tel" />
        </Field>
      </div>
      <Field label="Enquiry type">
        <select className="field-input" value={data.enquiry} onChange={e => set('enquiry', e.target.value)} style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%231C3829%27 stroke-width=%221.8%27><path d=%27m6 9 6 6 6-6%27/></svg>")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center', backgroundSize: '16px', paddingRight: 44 }}>
          {['Office Space Enquiry', 'Meeting Room Hire', 'Virtual Office', 'General Enquiry', 'Media', 'Other'].map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>
      {showSizeField && (
        <div style={{ marginTop: 20 }}>
          <Field label="Office size required">
            <select className="field-input" value={data.size} onChange={e => set('size', e.target.value)} style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%231C3829%27 stroke-width=%221.8%27><path d=%27m6 9 6 6 6-6%27/></svg>")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center', backgroundSize: '16px', paddingRight: 44 }}>
              {['Under 500 sq ft', '500–2,000 sq ft', '2,000–5,000 sq ft', '5,000+ sq ft', 'Not sure yet'].map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </Field>
        </div>
      )}
      <div style={{ marginTop: 20 }}>
        <Field label="Message" required error={errors.message}>
          <textarea className="field-input" rows={5} value={data.message} onChange={e => set('message', e.target.value)} placeholder="Tell us a little about your enquiry — timing, team size, anything we should know." style={{ resize: 'vertical', fontFamily: 'var(--font-sans)' }} />
        </Field>
      </div>

      {/* GDPR consent checkbox */}
      <div className="gdpr-row" style={{ marginTop: 20, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <input
          type="checkbox"
          id="gdpr-consent"
          checked={data.gdprConsent}
          onChange={e => set('gdprConsent', e.target.checked)}
          style={{ marginTop: 3, flexShrink: 0, accentColor: 'var(--dbv-forest)', width: 16, height: 16, cursor: 'pointer' }}
        />
        <label htmlFor="gdpr-consent" style={{ fontFamily: 'var(--font-sans)', fontSize: 13, lineHeight: 1.5, color: 'var(--dbv-graphite)', cursor: 'pointer' }}>
          I agree that Dunston Business Village Ltd may hold and use the details I have provided to respond to my enquiry, in accordance with their{' '}
          <PageLink to="privacy" style={{ color: 'var(--dbv-forest)', borderBottom: '1px solid var(--dbv-stone)', paddingBottom: 1 }}>Privacy Policy</PageLink>.
          <span style={{ color: 'var(--color-danger)', marginLeft: 4 }}>*</span>
        </label>
      </div>
      {errors.gdprConsent && (
        <div style={{ marginTop: 6, fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-danger)' }}>
          {errors.gdprConsent}
        </div>
      )}

      <button type="submit" disabled={submitting} className="btn btn--primary btn--lg" style={{
        marginTop: 24, width: '100%', justifyContent: 'center',
        fontSize: 14, opacity: submitting ? 0.7 : 1,
      }}>
        {submitting ? 'Sending…' : <>Send Enquiry <Icon name="arrowRight" size={14} stroke={2} /></>}
      </button>
      <p style={{ marginTop: 14, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--dbv-mist)', textAlign: 'center' }}>
        We answer all enquiries within one business day. No marketing list.
        {FORM_PROVIDER === 'mailto' && <span style={{ display: 'block', marginTop: 4, color: 'var(--color-warning)', fontSize: 12 }}>Note: submitting will open your email client. Configure Formspree or EmailJS for server-side capture.</span>}
      </p>
    </form>
  );
}

function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="field-label">
        {label}
        {required && <span style={{ color: 'var(--color-danger)', marginLeft: 4 }}>*</span>}
      </label>
      {children}
      {error && (
        <div style={{ marginTop: 6, fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--color-danger)' }}>
          {error}
        </div>
      )}
    </div>
  );
}

// ---------- CONTACT DETAILS / MAP ----------
function ContactDetails() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Google Maps iframe embed */}
      {/* TODO: For best results, replace the src URL below with the proper embed URL from Google Maps:
            1. Go to https://maps.google.com and search for "Dunston Business Village"
            2. Click Share → Embed a map
            3. Copy the iframe src value and paste it here
          The address-based query URL below is a reasonable fallback. */}
      <div style={{
        position: 'relative', aspectRatio: '4/3', borderRadius: 6, overflow: 'hidden',
        border: '1px solid var(--color-border)', boxShadow: '0 6px 18px rgba(28,56,41,.08)',
      }}>
        <iframe
          title="Dunston Business Village location map"
          src="https://maps.google.com/maps?q=Dunston+Business+Village,+Stafford+Rd,+Penkridge,+Stafford,+ST18+9AB&output=embed&z=15"
          width="100%"
          height="100%"
          style={{ border: 0, display: 'block' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <a href="https://maps.app.goo.gl/DKtxkwqPUQkyYDya8" target="_blank" rel="noopener noreferrer" style={{
          position: 'absolute', bottom: 16, right: 16,
          fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600,
          letterSpacing: '0.10em', textTransform: 'uppercase',
          background: 'var(--dbv-forest)', color: 'var(--dbv-cream)',
          padding: '10px 16px', borderRadius: 2,
          display: 'inline-flex', alignItems: 'center', gap: 8,
          textDecoration: 'none',
        }}>Get Directions <Icon name="arrowRight" size={12} stroke={2} /></a>
      </div>

      {/* Address card */}
      <div style={{ background: 'var(--dbv-forest)', color: 'var(--dbv-cream)', borderRadius: 6, padding: '28px 32px' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dbv-stone)', fontWeight: 600, marginBottom: 12 }}>Address</div>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: 20, lineHeight: 1.45, margin: '0 0 16px', color: 'var(--dbv-cream)' }}>
          Woodland Lodge,<br />Dunston Business Village,<br />Stafford Rd, Penkridge,<br />Stafford, ST18 9AB
        </p>
        <a href="https://maps.app.goo.gl/DKtxkwqPUQkyYDya8" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 15, color: 'var(--dbv-stone)', borderBottom: '1px solid var(--dbv-stone)', paddingBottom: 1, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Icon name="mapPin" size={13} /> Open in Google Maps
        </a>
      </div>

      {/* Phone / email / hours */}
      <div style={{
        background: 'var(--dbv-paper)', borderRadius: 6, padding: '28px 32px',
        border: '1px solid var(--color-border)',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dbv-sage)', fontWeight: 600, marginBottom: 8 }}>Phone</div>
            <a href="tel:01785711600" style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--dbv-forest)', fontWeight: 500, textDecoration: 'none', display: 'block' }}>01785 711600</a>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)', marginTop: 4 }}>Mon–Fri · 9am to 5pm</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dbv-sage)', fontWeight: 600, marginBottom: 8 }}>Email</div>
            <a href="mailto:enquiries@dbv.co.uk" style={{ fontFamily: 'var(--font-serif)', fontSize: 17, color: 'var(--dbv-forest)', fontWeight: 500, textDecoration: 'none', display: 'block', wordBreak: 'break-word' }}>enquiries@dbv.co.uk</a>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)', marginTop: 4 }}>Answered within 1 business day</div>
          </div>
        </div>
        <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--color-rule)' }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--dbv-sage)', fontWeight: 600, marginBottom: 12 }}>Opening hours</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8, fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--dbv-graphite)' }}>
            <div>Monday — Thursday</div><div style={{ fontFamily: 'var(--font-serif)' }}>8:30 am — 5:30 pm</div>
            <div>Friday</div><div style={{ fontFamily: 'var(--font-serif)' }}>8:30 am — 4:30 pm</div>
            <div>Saturday — Sunday</div><div style={{ fontFamily: 'var(--font-serif)', color: 'var(--dbv-mist)' }}>By appointment</div>
          </div>
          <div style={{ marginTop: 12, fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)', fontStyle: 'italic' }}>
            Site access is 24 hours, 7 days a week for tenants.
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- QUICK LINKS ----------
function QuickLinks() {
  const { navigate } = useRouter();
  const links = [
    { icon: 'mapPin', label: 'Street View', sub: 'Google Maps — external', href: 'https://maps.app.goo.gl/DKtxkwqPUQkyYDya8', external: true },
    { icon: 'building', label: 'Site Layout', sub: 'Interactive site map', to: 'sitemap' },
    { icon: 'car', label: 'Find Us', sub: 'Travel options and directions', to: 'location' },
    { icon: 'calendar', label: 'Availability', sub: 'Current office spaces', to: 'availability' },
    { icon: 'user', label: 'Tenant Login', sub: 'DBV Intranet access', href: 'https://forum.dunstonbusinessvillage.com', external: true },
  ];
  return (
    <section style={{ padding: '88px 0', background: 'var(--dbv-cream-warm)' }}>
      <div className="container">
        <SectionHead
          eyebrow="Quick links"
          italic="other ways to explore"
          title="Before you call."
        />
        <div className="dbv-grid-5" style={{ gap: 16 }}>
          {links.map((l, i) => {
            if (l.to) {
              return (
                <PageLink key={i} to={l.to} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12,
                  background: 'var(--dbv-paper)', border: '1px solid var(--color-border)',
                  borderRadius: 6, padding: '22px 24px',
                  textDecoration: 'none', color: 'var(--dbv-forest)',
                  transition: 'transform .2s, box-shadow .2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 28px rgba(28,56,41,.12)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={l.icon} size={18} stroke={1.4} />
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 500 }}>{l.label}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)' }}>{l.sub}</div>
                </PageLink>
              );
            }
            return (
              <a key={i} href={l.href} target={l.external ? '_blank' : undefined} rel={l.external ? 'noopener noreferrer' : undefined} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12,
                background: 'var(--dbv-paper)', border: '1px solid var(--color-border)',
                borderRadius: 6, padding: '22px 24px',
                textDecoration: 'none', color: 'var(--dbv-forest)',
                transition: 'transform .2s, box-shadow .2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 28px rgba(28,56,41,.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={l.icon} size={18} stroke={1.4} />
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 500 }}>{l.label}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--dbv-mist)' }}>{l.sub}</div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ---------- INTRANET BANNER ----------
function IntranetBanner() {
  return (
    <section style={{ padding: '72px 0', background: 'var(--dbv-forest)', color: 'var(--dbv-cream)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--dbv-stone)' }}>For tenants</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: 36, lineHeight: 1.1, color: 'var(--dbv-cream)', margin: '10px 0 8px' }}>
            Intranet &amp; Tenant Access.
          </h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 18, color: 'rgba(245,240,232,.85)', margin: 0 }}>
            Existing tenants can access the DBV Intranet and Forum using their login credentials.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="https://forum.dunstonbusinessvillage.com" target="_blank" rel="noopener noreferrer" className="btn btn--secondary" style={{ textDecoration: 'none' }}>
            Tenant Login
          </a>
          <a href="https://forum.dunstonbusinessvillage.com" target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light" style={{ textDecoration: 'none' }}>
            DBV Forum →
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <div data-screen-label="Contact">
      <PageHero
        eyebrow="Get in touch"
        title="We'd love to hear from you."
        subtitle="Whether you're looking for office space, have a question about our services, or just want to find out more about life at DBV — drop us a note. We answer all enquiries within one business day."
      />
      <section style={{ padding: '104px 0', background: 'var(--dbv-cream)' }}>
        <div className="container dbv-grid-contact" style={{ gap: 56, alignItems: 'start' }}>
          <ContactForm />
          <ContactDetails />
        </div>
      </section>
      <QuickLinks />
      <IntranetBanner />
    </div>
  );
}

window.PAGES_REGISTRY = window.PAGES_REGISTRY || {};
window.PAGES_REGISTRY.contact = ContactPage;
