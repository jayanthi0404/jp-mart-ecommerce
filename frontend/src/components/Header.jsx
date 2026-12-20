import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaHome,
  FaChartLine,
  FaTags,
  FaStore,
  FaHeart,
  FaRocket,
} from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo-green.png";
// import banner from "../assets/banner/banner.png";
import "../index.css";
import "../media_query.css";
import { useSearch } from "../context/SearchContext";
import ImageSlider from "../components/ImageSlider";

const Header = () => {
  const { searchText, setSearchText } = useSearch();
  const location = useLocation();

  useEffect(() => {
    setSearchText("");
  }, [location.pathname]);

  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear LocalStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("loggedInUser");

    // Clear SessionStorage
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    sessionStorage.removeItem("loggedInUser");

    navigate("/", { replace: true });
  };

  return (
    <div className="header-container">
      <div className="header-delivery">
        <p>Free Delivery on orders above Rs.499</p>
        <p>Track order</p>
      </div>
      <div className="header-content">
        <div className="header-logo">
          <img src={logo} alt="logo" />
        </div>
        <div className="header-icons">
          <div>
            <Link className="home header-icon" to="/home">
              <FaHome className="icon" title="Home" />
            </Link>
          </div>
          <div>
            <Link className="wish header-icon" to="/wishlist">
              <FaHeart className="icon" title="Wish List" />
            </Link>
          </div>
          <div>
            <Link className="cart header-icon" to="/cart">
              <FaShoppingCart className="icon" title="Cart" />
            </Link>
          </div>
          <div>
            <Link className="loginsignup header-icon" to="/">
              <FaUser className="icon" title="Login" />
            </Link>
          </div>

          <div>
            <button className="loginsignup header-icon" onClick={handleLogout}>
              <MdLogout className="icon" title="logout" />
            </button>
          </div>
        </div>
      </div>
      <div className="banner">
        <div>
          {/* <img id="banner-img" src={banner} alt="banner-img" /> */}
          <ImageSlider />
        </div>
        <div className="banner-content">
          <h1>Every basket filled with love and care</h1>
          <p>
            Top quality products at your doorstep. <br /> Eat healty, live
            healthy.
          </p>
        </div>
      </div>
    </div>
  );
};
export default Header;
