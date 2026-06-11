// Router — page state + scroll-to-top on navigation.
// Pages register themselves via window.PAGES_REGISTRY = { id: Component }.

const PAGE_META = {
  home:         { title: 'Dunston Business Village — Heritage Offices in Staffordshire',           description: 'Award-winning serviced and managed offices in 25 acres of Staffordshire countryside. 5 minutes from M6 Junction 13. Flexible terms from 3 months.' },
  spaces:       { title: 'Office Space — Serviced, Managed & Virtual | Dunston Business Village', description: 'Serviced offices, managed suites, virtual office addresses, commercial leases, and more. From 200 to 10,000+ sq ft with flexible terms.' },
  availability: { title: 'Office Availability — Current Spaces | Dunston Business Village',        description: 'Check current office space availability at Dunston Business Village. Contact us on 01785 711600 for up-to-date availability and a viewing.' },
  meetingrooms: { title: 'Meeting Room Hire Staffordshire | Dunston Business Village',             description: 'Professional meeting rooms for hire from £35/hour. Up to 40 delegates, broadband, projectors, catering. 5 minutes from M6 Junction 13, Stafford.' },
  amenities:    { title: 'Facilities & Amenities | Dunston Business Village',                      description: 'On-site amenities including The Courtyard Bar & Restaurant, EV charging, showers, 24-hour access, concierge, and more.' },
  location:     { title: 'Location — Stafford, Staffordshire | Dunston Business Village',         description: 'Dunston Business Village is located on Stafford Rd, Penkridge, Stafford, ST18 9AB — 5 minutes from M6 Junction 13.' },
  contact:      { title: 'Contact Us | Dunston Business Village',                                 description: 'Get in touch with Dunston Business Village. Call 01785 711600, email enquiries@dbv.co.uk, or fill in our online enquiry form.' },
  about:        { title: 'About Us — Our Story | Dunston Business Village',                       description: 'The story of Dunston Business Village — eight restored 1800s farm buildings transformed into award-winning business space across 25 Staffordshire acres.' },
  community:    { title: 'Community & News | Dunston Business Village',                            description: 'News, events, and stories from the Dunston Business Village community of 90+ businesses.' },
  vision:       { title: 'Our Vision & Team | Dunston Business Village',                          description: 'Meet the team behind Dunston Business Village and discover our vision for the future of the estate.' },
  directory:    { title: 'Business Directory | Dunston Business Village',                         description: 'Browse 90+ businesses based at Dunston Business Village, Staffordshire.' },
  privacy:      { title: 'Privacy Policy | Dunston Business Village',                             description: 'How Dunston Business Village Ltd collects, uses, and protects your personal data under UK GDPR.' },
  cookies:      { title: 'Cookie Policy | Dunston Business Village',                              description: 'Information about the cookies used on the Dunston Business Village website.' },
  legal:        { title: 'Legal Notice | Dunston Business Village',                               description: 'Legal notice, terms of use, and company information for Dunston Business Village Ltd.' },
};

const RouterContext = React.createContext({ page: 'home', navigate: () => {} });

function useRouter() {return React.useContext(RouterContext);}

function RouterProvider({ children }) {
  const [page, setPage] = React.useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash && window.PAGES_REGISTRY?.[hash] ? hash : 'home';
  });
  const navigate = React.useCallback((id) => {
    setPage(id);
    window.location.hash = id;
    // Scroll the main container, but only when not already at top
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      // Re-tag sections after navigation so reveal animations fire on the new page.
      setTimeout(() => window.__DBV_RETAG && window.__DBV_RETAG(), 16);
    });
  }, []);

  // Update document.title and meta description on every page change
  React.useEffect(() => {
    const meta = PAGE_META[page] || PAGE_META.home;
    document.title = meta.title;
    let descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, [page]);

  React.useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && window.PAGES_REGISTRY?.[hash]) setPage(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <RouterContext.Provider value={{ page, navigate }}>
      {children}
    </RouterContext.Provider>);

}

// A "link" that calls navigate(). Drops the underline default on <a>.
function PageLink({ to, children, style, className, onClick, ...rest }) {
  const { navigate } = useRouter();
  return (
    <a
      href={`#${to}`}
      className={className}
      style={{ textDecoration: 'none', borderBottom: 0, ...style, color: "rgb(144, 144, 144)" }}
      onClick={(e) => {
        // Allow modifier-clicks to open in new tab normally
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        navigate(to);
        onClick && onClick(e);
      }}
      {...rest}>
      
      {children}
    </a>);

}

function PageOutlet() {
  const { page } = useRouter();
  const registry = window.PAGES_REGISTRY || {};
  const Page = registry[page] || registry.home;
  if (!Page) return null;
  // Keyed wrapper so React re-mounts on route change and CSS animation re-runs.
  return (
    <div key={page} className="anim-page-enter">
      <Page />
    </div>
  );
}

Object.assign(window, { RouterProvider, RouterContext, useRouter, PageLink, PageOutlet });