// Privacy Policy page — UK GDPR compliant

function PrivacyPage() {
  const { navigate } = useRouter();
  return (
    <div data-screen-label="Privacy">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy."
        subtitle="How Dunston Business Village Ltd collects, uses, and protects your personal data."
      />
      <section style={{ padding: '80px 0', background: 'var(--dbv-cream)' }}>
        <div className="container-narrow">
          <p className="legal-last-updated">Last updated: June 2026 · Dunston Business Village Ltd · Company No. 4223216</p>
          <div className="legal-content">

            <h2>1. Who we are</h2>
            <p>
              Dunston Business Village Ltd (<strong>"DBV"</strong>, <strong>"we"</strong>, <strong>"us"</strong>, <strong>"our"</strong>) is the data controller for personal data collected through this website and through our business operations. We are registered in England and Wales under Company Number 4223216.
            </p>
            <p>
              <strong>Registered office:</strong> Woodland Lodge, Stafford Rd, Penkridge, Stafford, ST18 9AB<br />
              <strong>Contact:</strong> <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a> · <a href="tel:01785711600">01785 711600</a>
            </p>

            <h2>2. What personal data we collect</h2>
            <p>We may collect and process the following personal data:</p>
            <h3>Information you provide directly</h3>
            <ul>
              <li>Name, company name, job title</li>
              <li>Email address and telephone number</li>
              <li>Postal address (for virtual office or correspondence services)</li>
              <li>Enquiry content and messages submitted via our contact form</li>
              <li>Office size requirements and lease preferences</li>
            </ul>
            <h3>Information collected automatically</h3>
            <ul>
              <li>IP address and browser type (where analytics are enabled)</li>
              <li>Pages visited and time spent on the site</li>
              <li>Referring website or search term</li>
              <li>Device type and operating system</li>
            </ul>
            <h3>Information from third parties</h3>
            <ul>
              <li>Business contact details provided through referrals or networking events</li>
              <li>Information from LinkedIn or other professional networks where you connect with us</li>
            </ul>

            <h2>3. How we use your personal data</h2>
            <p>We use personal data for the following purposes:</p>
            <ul>
              <li><strong>To respond to enquiries</strong> — processing and responding to contact form submissions, phone and email enquiries about office space and services (lawful basis: legitimate interests / contract)</li>
              <li><strong>To provide our services</strong> — managing tenancy agreements, billing, access control, and day-to-day operation of the business village (lawful basis: contract)</li>
              <li><strong>To send service communications</strong> — important notices about the estate, maintenance, access, or your tenancy (lawful basis: contract / legitimate interests)</li>
              <li><strong>To send marketing communications</strong> — newsletters, news updates, and promotional content about DBV services, only where you have opted in (lawful basis: consent)</li>
              <li><strong>To improve our website and services</strong> — analysing how visitors use our site to identify improvements (lawful basis: legitimate interests)</li>
              <li><strong>To comply with legal obligations</strong> — financial records, VAT returns, Companies House filings (lawful basis: legal obligation)</li>
            </ul>

            <h2>4. How long we keep your data</h2>
            <ul>
              <li><strong>Enquiry data</strong> — 2 years from the date of enquiry, unless a tenancy agreement is entered</li>
              <li><strong>Tenancy records</strong> — 7 years after the end of the tenancy (HMRC requirement)</li>
              <li><strong>Marketing opt-in data</strong> — until you withdraw consent</li>
              <li><strong>Website analytics data</strong> — up to 26 months</li>
            </ul>

            <h2>5. Who we share your data with</h2>
            <p>We do not sell your personal data. We may share it with:</p>
            <ul>
              <li><strong>IT service providers</strong> — hosting, email, and CRM providers who process data on our behalf under data processing agreements</li>
              <li><strong>Professional advisers</strong> — solicitors, accountants, and insurers where necessary</li>
              <li><strong>HMRC and regulatory bodies</strong> — where required by law</li>
              <li><strong>The DBV tenants directory</strong> — your business name, building location, and phone number may be listed in the on-site tenant directory (tenants only; you may request removal)</li>
            </ul>
            <p>All third-party processors are required to handle your data securely and in accordance with UK GDPR.</p>

            <h2>6. Your rights</h2>
            <p>Under UK GDPR you have the following rights:</p>
            <ul>
              <li><strong>Right of access</strong> — to request a copy of the personal data we hold about you</li>
              <li><strong>Right to rectification</strong> — to request correction of inaccurate data</li>
              <li><strong>Right to erasure</strong> — to request deletion of your data (subject to legal obligations)</li>
              <li><strong>Right to restriction</strong> — to restrict how we process your data in certain circumstances</li>
              <li><strong>Right to data portability</strong> — to receive your data in a commonly used format</li>
              <li><strong>Right to object</strong> — to object to processing based on legitimate interests or for direct marketing</li>
              <li><strong>Right to withdraw consent</strong> — at any time, where processing is based on consent (this does not affect lawfulness of prior processing)</li>
            </ul>
            <p>
              To exercise any of these rights, contact us at <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a>. We will respond within one calendar month. You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
            </p>

            <h2>7. Cookies</h2>
            <p>
              This website uses cookies. For full details of the cookies we use and how to manage them, please see our <button onClick={() => navigate('cookies')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--dbv-forest)', borderBottom: '1px solid var(--dbv-stone)', fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 400 }}>Cookie Policy</button>.
            </p>

            <h2>8. Security</h2>
            <p>
              We take appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, or destruction. Our website is served over HTTPS. Access to personal data within our organisation is restricted to those who need it to perform their role.
            </p>

            <h2>9. International transfers</h2>
            <p>
              We aim to store and process your personal data within the UK and European Economic Area. Where any third-party service provider is based outside the UK/EEA, we ensure appropriate safeguards are in place (such as Standard Contractual Clauses or adequacy decisions).
            </p>

            <h2>10. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The date at the top of this page shows when it was last revised. Continued use of our website following any update constitutes acceptance of the revised policy.
            </p>

            <h2>11. Contact us</h2>
            <p>
              For any privacy-related questions or to exercise your rights:<br />
              <strong>Email:</strong> <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a><br />
              <strong>Phone:</strong> <a href="tel:01785711600">01785 711600</a><br />
              <strong>Post:</strong> Dunston Business Village Ltd, Woodland Lodge, Stafford Rd, Penkridge, Stafford, ST18 9AB
            </p>
          </div>

          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--color-border)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button onClick={() => navigate('cookies')} className="btn btn--ghost btn--sm">Cookie Policy</button>
            <button onClick={() => navigate('legal')} className="btn btn--ghost btn--sm">Legal Notice</button>
            <button onClick={() => navigate('contact')} className="btn btn--primary btn--sm">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
}

window.PAGES_REGISTRY = window.PAGES_REGISTRY || {};
window.PAGES_REGISTRY.privacy = PrivacyPage;
