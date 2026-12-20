import "./App.css";
import { Route, Routes } from "react-router-dom";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Header from "./components/Header";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ProductPage from "./pages/ProductPage";
import Brand from "./pages/Brand";
import NewArrival from "./pages/NewArrival";
import Offer from "./pages/Offer";
import Wishlist from "./pages/Wishlist";
import Bestseller from "./pages/BestSeller";
import Cart from "./pages/Cart";
import ProductList from "./components/product/Productlist";
import ProductCard from "./components/product/ProductCard";
import { SearchProvider } from "./context/SearchContext";
import AboutUs from "./pages/AboutUs";
import OurStore from "./pages/OurStore";
import CommonIssues from "./pages/CommonIssues";
import TrackOrder from "./pages/Trackorder";
import ContactUs from "./pages/ContactUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RefundPolicy from "./pages/RefundPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import TermsandConditions from "./pages/TermsandConditions";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "../routes/ProtectedRoute";
import PublicRoute from "../routes/PublicRoute";

function App() {
  return (
    <SearchProvider>
      <div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 1500,
            style: {
              borderRadius: "10px",
              background: "#ffffff",
              color: "#333333",
              fontSize: "14px",
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicRoute/>}>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/header" element={<Header />} />
            <Route path="/home" element={<Home />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="/bestseller" element={<Bestseller />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/brand" element={<Brand />} />
            <Route path="/brand/:brandName" element={<Brand />} />
            <Route path="/newarrival" element={<NewArrival />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/productlist" element={<ProductList />} />
            <Route path="/productcard" element={<ProductCard />} />

            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/ourstore" element={<OurStore />} />
            <Route path="/commonissues" element={<CommonIssues />} />
            <Route path="/trackorder" element={<TrackOrder />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/privacypolicy" element={<PrivacyPolicy />} />
            <Route path="/refundpolicy" element={<RefundPolicy />} />
            <Route path="/shippingpolicy" element={<ShippingPolicy />} />
            <Route
              path="/termsandconditions"
              element={<TermsandConditions />}
            />
          </Route>
        </Routes>
      </div>
    </SearchProvider>
  );
}

export default App;
