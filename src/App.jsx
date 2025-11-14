import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";
import NewsEventsComponent from "./components/AboutUs/NewsEventsComponent";
import ActionFloatingButtons from "./components/FloatingButtons/ActionFloatingButtons";
import FloatingButtons from "./components/FloatingButtons/FloatingButtons";
import Footer from "./components/Footer/Footer";
import Loader from "./components/loader/Loader";
import { ModalProvider } from "./components/Modal/ModalProvider";
import Navbar, { carData } from "./components/navbar/Navbar";
import NotFound from "./components/notFound/NotFound";
import ModelForm from "./components/FloatingButtons/ModelForm";
import ContactUs from "./pages/ContactUs";
import DealerLocator from "./pages/DealerLocator";
import Home from "./pages/Home";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ComparePage from "./pages/products/ComparePage";
import OverviewPage from "./pages/products/OverviewPage";
import PricePage from "./pages/products/PricePage";
import SpecsPage from "./pages/products/SpecsPage";
import Service from "./pages/Service";
import Sitemap from "./pages/Sitemap";
import TermsCondition from "./pages/TermsCondition";
import TestDrive from "./pages/TestDrive";
import Article from "./pages/About/Article";
import Ourstory from "./pages/About/OurStory";

const navigation = [
  { label: "Home", link: "/", component: <Home /> },
  {
    label: "News and Events",
    link: "/news-events",
    component: <NewsEventsComponent />,
  },
  { label: "Article", link: "/article", component: <Article /> },
  { label: "Our Story", link: "/brand-story", component: <Ourstory /> },
  { label: "Contact Us", link: "/contact", component: <ContactUs /> },
  {
    label: "Dealer Locator",
    link: "/dealer-locator",
    component: <DealerLocator />,
  },
  {
    label: "Privacy Policy",
    link: "/privacy-policy",
    component: <PrivacyPolicy />,
  },
  { label: "Service", link: "/service", component: <Service /> },
  { label: "Sitemap", link: "/sitemap", component: <Sitemap /> },
  {
    label: "Terms Conditions",
    link: "/terms-conditions",
    component: <TermsCondition />,
  },
  { label: "Test Drive", link: "/test-drive", component: <TestDrive /> },
];

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);
  return null;
};

const ProductRoutes = () => (
  <Routes>
    <Route
      path="overview"
      element={
        <>
          <OverviewPage />
          <ActionFloatingButtons />
        </>
      }
    />
    <Route
      path="specs"
      element={
        <>
          <SpecsPage />
          <ActionFloatingButtons />
        </>
      }
    />
    <Route
      path="price"
      element={
        <>
          <PricePage />
          <ActionFloatingButtons />
        </>
      }
    />
    <Route
      path="compare"
      element={
        <>
          <ComparePage />
          <ActionFloatingButtons />
        </>
      }
    />
    <Route path="brochure" element={<NotFound />} />
    <Route index element={<NotFound />} />
  </Routes>
);

const ProductGuard = ({ children }) => {
  const { productName } = useParams();
  const launchedProducts = carData
    .filter((car) => car.isLaunched)
    .map((car) => car.name.toLowerCase());

  if (productName && !launchedProducts.includes(productName.toLowerCase())) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const App = () => {
  const { loading: modelsLoading } = useSelector((state) => state.models);
  const { loading: priceLoading } = useSelector((state) => state.price);
  const { loading: contactLoading } = useSelector((state) => state.contact);
  const { loading: commonLoading } = useSelector((state) => state.common);
  const [showForm, setShowForm] = useState(false);

  const location = useLocation();
  const isProductPage = /^\/[^/]+\/(overview|specs|price|compare)/.test(
    location.pathname
  );

  const loadingValue =
    modelsLoading || priceLoading || contactLoading || commonLoading;

  useEffect(() => {
    const callFormModel = setTimeout(() => {
      setShowForm(true);
    }, 8000);
    return () => clearTimeout(callFormModel);
  }, []);

  return (
    <ModalProvider>
      <div className={`relative pt-[80px] ${isProductPage ? "pb-16" : "pb-0"}`}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          {navigation.map((item) => (
            <Route
              key={item.label}
              path={item.link}
              element={item.component || <Home />}
            />
          ))}
          <Route
            path="/:productName/*"
            element={
              <ProductGuard>
                <ProductRoutes />
              </ProductGuard>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <FloatingButtons />
        {/* {showForm && <ModelForm onClose={() => setShowForm(false)} />}
        {loadingValue && <Loader />} */}
        <Footer />
      </div>
    </ModalProvider>
  );
};

export default App;
