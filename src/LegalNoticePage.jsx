// Legal Notice / Terms & Conditions page

function LegalNoticePage() {
  const { navigate } = useRouter();
  return (
    <div data-screen-label="Legal">
      <PageHero
        eyebrow="Legal"
        title="Legal Notice."
        subtitle="Terms and conditions of use for the Dunston Business Village website."
      />
      <section style={{ padding: '80px 0', background: 'var(--dbv-cream)' }}>
        <div className="container-narrow">
          <p className="legal-last-updated">Last updated: June 2026 · Dunston Business Village Ltd · Company No. 4223216</p>
          <div className="legal-content">

            <h2>1. Company information</h2>
            <p>
              This website (<strong>www.dunstonbusinessvillage.com</strong>) is operated by:
            </p>
            <p>
              <strong>Dunston Business Village Ltd</strong><br />
              Registered in England and Wales<br />
              Company Number: 4223216<br />
              VAT Registration Number: 775 9676 54<br />
              Registered Office: Woodland Lodge, Stafford Rd, Penkridge, Stafford, ST18 9AB<br />
              Telephone: <a href="tel:01785711600">01785 711600</a><br />
              Email: <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a>
            </p>

            <h2>2. Acceptance of terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by these terms and conditions. If you do not agree to these terms, please do not use this website.
            </p>

            <h2>3. Use of this website</h2>
            <p>You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others. You must not:</p>
            <ul>
              <li>Use this website in any way that violates applicable local, national, or international laws or regulations</li>
              <li>Transmit any unsolicited or unauthorised advertising or promotional material</li>
              <li>Attempt to gain unauthorised access to any part of this website or its connected systems</li>
              <li>Use this website to transmit any harmful, offensive, or defamatory content</li>
              <li>Reproduce, duplicate, copy, or resell any part of this website in contravention of the terms herein</li>
            </ul>

            <h2>4. Intellectual property</h2>
            <p>
              All content on this website — including text, graphics, logos, images, and software — is the property of Dunston Business Village Ltd or its content suppliers and is protected by UK and international copyright laws.
            </p>
            <p>
              You may view, download, and print pages from this website for your own personal, non-commercial use only. Any other use requires our prior written permission.
            </p>
            <p>
              The DBV logo, branding, and trading name "Dunston Business Village" are registered trade marks of Dunston Business Village Ltd. Unauthorised use is prohibited.
            </p>

            <h2>5. Accuracy of information</h2>
            <p>
              We make every effort to ensure that the information on this website is accurate and up to date. However, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or suitability of the information on this website.
            </p>
            <p>
              Availability of office space, pricing, and service terms are subject to change. Please contact us to confirm current availability and pricing before making any commercial decisions.
            </p>

            <h2>6. Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, Dunston Business Village Ltd excludes all liability for any loss or damage arising from your use of, or inability to use, this website or its content.
            </p>
            <p>
              This includes, without limitation, direct loss, loss of business or profits, damage to data, software, computer equipment, or any indirect or consequential loss.
            </p>

            <h2>7. Third-party links</h2>
            <p>
              This website may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those websites and accept no responsibility for them or for any loss or damage that may arise from your use of them.
            </p>
            <p>
              The inclusion of any link does not imply our endorsement of the linked website.
            </p>

            <h2>8. Business directory</h2>
            <p>
              The business directory on this website lists tenants and businesses based at Dunston Business Village. Listing details are provided in good faith based on information held at the time of publication. DBV does not verify the business activities, credentials, or trading status of listed businesses.
            </p>
            <p>
              If you believe a business is using our address fraudulently, please contact us immediately at <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a> or call <a href="tel:01785711600">01785 711600</a>.
            </p>

            <h2>9. Privacy and cookies</h2>
            <p>
              Our collection and use of personal data is governed by our <button onClick={() => navigate('privacy')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--dbv-forest)', borderBottom: '1px solid var(--dbv-stone)', fontFamily: 'var(--font-sans)', fontSize: 15 }}>Privacy Policy</button>. Our use of cookies is covered by our <button onClick={() => navigate('cookies')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--dbv-forest)', borderBottom: '1px solid var(--dbv-stone)', fontFamily: 'var(--font-sans)', fontSize: 15 }}>Cookie Policy</button>.
            </p>

            <h2>10. Governing law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of England and Wales. Any dispute arising under these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>

            <h2>11. Changes to these terms</h2>
            <p>
              We reserve the right to update these terms and conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website following any changes constitutes your acceptance of the new terms.
            </p>

            <h2>12. Contact</h2>
            <p>
              For any questions about these terms, please contact:<br />
              <strong>Email:</strong> <a href="mailto:enquiries@dbv.co.uk">enquiries@dbv.co.uk</a><br />
              <strong>Phone:</strong> <a href="tel:01785711600">01785 711600</a><br />
              <strong>Post:</strong> Dunston Business Village Ltd, Woodland Lodge, Stafford Rd, Penkridge, Stafford, ST18 9AB
            </p>

          </div>

          <div style={{ marginTop: 48, paddingTop: 32, borderTop: '1px solid var(--color-border)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button onClick={() => navigate('privacy')} className="btn btn--ghost btn--sm">Privacy Policy</button>
            <button onClick={() => navigate('cookies')} className="btn btn--ghost btn--sm">Cookie Policy</button>
            <button onClick={() => navigate('contact')} className="btn btn--primary btn--sm">Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
}

window.PAGES_REGISTRY = window.PAGES_REGISTRY || {};
window.PAGES_REGISTRY.legal = LegalNoticePage;
