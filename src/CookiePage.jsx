// Cookie Policy page

function CookiePage() {
  const { navigate } = useRouter();
  return (
    <div data-screen-label="Cookies">
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy."
        subtitle="Information about the cookies used on the Dunston Business Village website."
      />
      <section style={{ padding: '80px 0', background: 'var(--dbv-cream)' }}>
        <div className="container-narrow">
          <p className="legal-last-updated">Last updated: June 2026 · Dunston Business Village Ltd · Company No. 4223216</p>
          <div className="legal-content">

            <h2>1. What are cookies?</h2>
            <p>
              Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work efficiently, to remember your preferences, and to provide information to website owners about how their site is being used.
            </p>

            <h2>2. How we use cookies</h2>
            <p>
              The Dunston Business Village website uses a small number of cookies to ensure the site functions correctly and to help us understand how visitors use it. We do not use cookies for advertising or to track you across other websites.
            </p>

            <h2>3. Types of cookies we use</h2>

            <h3>Essential cookies</h3>
            <p>These cookies are strictly necessary for the website to function. They cannot be disabled.</p>
            <div style={{ overflowX: 'auto', marginBottom: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: 'var(--dbv-forest)', color: 'var(--dbv-cream)' }}>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Cookie name</th>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Purpose</th>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--color-rule)' }}>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-forest)', fontWeight: 500 }}>Session state</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Maintains page state during your visit (stored in sessionStorage, not a cookie)</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Session</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Analytics cookies (if enabled)</h3>
            <p>
              We may use analytics tools such as Google Analytics to understand how visitors interact with our website. These cookies collect information in an anonymous form, including the number of visitors, where visitors have come from, and the pages they visited. This data helps us improve our website.
            </p>
            <div style={{ overflowX: 'auto', marginBottom: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: 'var(--dbv-forest)', color: 'var(--dbv-cream)' }}>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Cookie name</th>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Provider</th>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Purpose</th>
                    <th style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 600 }}>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--color-rule)' }}>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-forest)', fontWeight: 500 }}>_ga</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Google Analytics</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Distinguishes users</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>2 years</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-rule)' }}>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-forest)', fontWeight: 500 }}>_gid</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Google Analytics</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Distinguishes users</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>24 hours</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-forest)', fontWeight: 500 }}>_gat</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Google Analytics</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>Throttles request rate</td>
                    <td style={{ padding: '10px 14px', color: 'var(--dbv-graphite)' }}>1 minute</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              You can opt out of Google Analytics by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.
            </p>

            <h3>Third-party cookies</h3>
            <p>
              When we embed a Google Map on our location or contact pages, Google may set cookies on your device as part of the map embed. These are subject to <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's Privacy Policy</a>.
            </p>

            <h2>4. How to manage cookies</h2>
            <p>You can control and delete cookies through your browser settings. Instructions for common browsers:</p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>
            <p>
              Please note that disabling cookies may affect the functionality of this website and other websites you visit.
            </p>

            <h2>5. Changes to this policy</h2>
            <p>
              We may update this Cookie Policy from time to time. The date at the top of this page shows when it was last revised.
            </p>

            <h2>6. Contact us</h2>
            <p>
              If you have questions about our use of cookies, contact us at <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a> or call <a href="tel:01785711600">01785 711600</a>.
            </p>

          </div>

          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--color-border)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button onClick={() => navigate('privacy')} className="btn btn--ghost btn--sm">Privacy Policy</button>
            <button onClick={() => navigate('legal')} className="btn btn--ghost btn--sm">Legal Notice</button>
            <button onClick={() => navigate('contact')} className="btn btn--primary btn--sm">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
}

window.PAGES_REGISTRY = window.PAGES_REGISTRY || {};
window.PAGES_REGISTRY.cookies = CookiePage;
