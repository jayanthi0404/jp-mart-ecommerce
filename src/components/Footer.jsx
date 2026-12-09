import logo from "../assets/logo-white.png"
import { FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaXTwitter } from "react-icons/fa6";
import Features from "./Features";
import "../styles/footer.css";
import "../styles/company.css";
import "../styles/customerservice.css";
import "../styles/policy.css";


function Footer(){
    return(
        <div className="footer">
            <Features/>
            <div className="footer-container">
                <div className="footer-box">
                    <img src={logo} alt="logo" />    
                    <h4>Follow us on</h4>
                    <div className="socialmedia">
                        <span><FaInstagram /></span>
                        <span><FaXTwitter /></span>
                        <span><FaFacebook /></span>
                        <span><FaYoutube/></span>
                    </div>
                </div>
                <div className="footer-email">
                    <h3>Get notified by email</h3>
                    <p>How else can we tell you about monthly offers and special discounts ?</p>
                    <input type="text" className="footer-input" placeholder="Enter your email address"/> <button type="submit" className="footer-submit">Submit</button>
                </div>
                <div className="footer-box">
                    <h3>Company</h3>
                    <Link className="footer-list" to="/aboutus"><span>About Us</span></Link>
                    <Link className="footer-list" to="/ourstore"><span>Our Store</span></Link>
                    <Link className="footer-list" to="/commonissues"><span>Common Issues</span></Link>
                </div>
                <div className="footer-box">
                    <h3>Customer Service</h3>
                    <Link className="footer-list" to="/trackorder"><span>Track Order</span></Link>
                    <Link className="footer-list" to="/contactus"><span>Contact us</span></Link>
                </div>
                <div className="footer-box">
                    <h3>Policy</h3>
                    <Link className="footer-list" to="/privacypolicy"><span>Privacy Policy</span></Link>
                    <Link className="footer-list" to="/refundpolicy"><span>Refund Policy</span></Link>
                    <Link className="footer-list" to="/shippingpolicy"><span>Shipping Policy</span></Link>
                    <Link className="footer-list" to="/termsandconditions"><span>Terms and Conditions</span></Link>
                </div>
            </div>
        </div>
    );
}
export default Footer;