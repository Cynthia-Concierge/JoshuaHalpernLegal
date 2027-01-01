import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Seo from "./components/Seo";
import A11yEnhancer from "./components/A11yEnhancer";
import { captureAttributionFromUrl } from "./utils/attribution";
import { initPostHog, trackPageview } from "./lib/posthog";

// Keep core ad landing page + thank-you eager for instant mobile FCP; lazy-load secondary routes
import Index from "./pages/Index";
import ThankYou from "./pages/ThankYou";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));
const LawyerOnCall = lazy(() => import("./pages/LawyerOnCall"));
const RepresentativeMatters = lazy(() => import("./pages/RepresentativeMatters"));
const Formation = lazy(() => import("./pages/Formation"));
const FormationIntake = lazy(() => import("./pages/FormationIntake"));
const FormationThankYou = lazy(() => import("./pages/FormationThankYou"));
const BookingThankYou = lazy(() => import("./pages/BookingThankYou"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const PaymentPolicy = lazy(() => import("./pages/PaymentPolicy"));
const Accessibility = lazy(() => import("./pages/Accessibility"));
const RealEstate = lazy(() => import("./pages/RealEstate"));
const RealEstateThankYou = lazy(() => import("./pages/RealEstateThankYou"));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AttributionCapture = () => {
  // First-touch attribution: persist UTM/fbclid/gclid to sessionStorage on the
  // very first page load, so a click on a Meta ad -> /lawyeroncall -> /formation/intake
  // still gets attributed when the form posts.
  useEffect(() => {
    captureAttributionFromUrl();
    initPostHog();
  }, []);
  return null;
};

const PostHogPageview = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    trackPageview();
  }, [pathname, search]);
  return null;
};

const Layout = () => {
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/lawyeroncall" ||
    location.pathname === "/lawyeroncall/about" ||
    location.pathname === "/lawyeroncall/thank-you" ||
    location.pathname === "/thank-you" ||
    location.pathname === "/formation/intake" ||
    location.pathname === "/formation/thank-you" ||
    location.pathname === "/booking/thank-you" ||
    location.pathname === "/realestate" ||
    location.pathname === "/realestate/thank-you";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:text-slate-900 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <Seo />
      <AttributionCapture />
      <PostHogPageview />
      <A11yEnhancer />
      {!hideNavbar && <Navbar />}
      <div id="main-content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lawyeroncall" element={<Index />} />
            <Route path="/lawyeroncall/about" element={<About funnel />} />
            <Route path="/lawyeroncall/thank-you" element={<ThankYou />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/faqs" element={<Navigate to="/faq" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/llc-formation" element={<Navigate to="/services#business" replace />} />
            <Route path="/services/estate-planning" element={<Navigate to="/services#family" replace />} />
            <Route path="/services/contract-drafting" element={<Navigate to="/services#contracts" replace />} />
            <Route path="/services/brand-protection" element={<Navigate to="/services#brand" replace />} />
            <Route path="/services/real-estate-llc" element={<Navigate to="/services#realestate" replace />} />
            <Route path="/services/website-compliance" element={<Navigate to="/services#online" replace />} />
            <Route path="/outside-general-counsel" element={<LawyerOnCall />} />
            <Route path="/lawyer-on-call" element={<Navigate to="/outside-general-counsel" replace />} />

            {/* Legacy Wix product/policy URLs — redirect cleanly instead of blank screen */}
            <Route path="/product-page/estate-planning-unmarried" element={<Navigate to="/services#family" replace />} />
            <Route path="/product-page/basic-contract-drafting-or-review-package" element={<Navigate to="/services#contracts" replace />} />
            <Route path="/product-page/basic-llc-formation-package" element={<Navigate to="/services#business" replace />} />
            <Route path="/product-page/advanced-llc-formation-package" element={<Navigate to="/services#business" replace />} />
            <Route path="/product-page/website-compliance-package" element={<Navigate to="/services#online" replace />} />
            <Route path="/product-page/*" element={<Navigate to="/services" replace />} />
            <Route path="/refund-polic" element={<Navigate to="/payment-policy" replace />} />
            <Route path="/refund-policy" element={<Navigate to="/payment-policy" replace />} />

            <Route path="/representative-matters" element={<RepresentativeMatters />} />
            <Route path="/formation" element={<Formation />} />
            <Route path="/formation/intake" element={<FormationIntake />} />
            <Route path="/formation/thank-you" element={<FormationThankYou />} />
            <Route path="/booking/thank-you" element={<BookingThankYou />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/payment-policy" element={<PaymentPolicy />} />
            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/realestate" element={<RealEstate />} />
            <Route path="/realestate/thank-you" element={<RealEstateThankYou />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
};

const App = () => (
  <ErrorBoundary>
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  </ErrorBoundary>
);

export default App;
