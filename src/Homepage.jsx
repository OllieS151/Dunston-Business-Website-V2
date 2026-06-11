// Homepage — composition of all home sections in spec order.

function Homepage() {
  return (
    <>
      <HomeHero />
      <AwardsStrip />
      <KeyStats />
      <OfficeOptions />
      <WhyDBV />
      <DirectoryTeaser />
      <Testimonials />
      <GoogleReviews />
      <NewsPreview />
      <HomeCtaBanner />
    </>
  );
}

window.Homepage = Homepage;
