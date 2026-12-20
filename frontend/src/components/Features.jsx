import {
  FaShippingFast,
  FaShieldAlt,
  FaWallet,
  FaHeadset,
} from "react-icons/fa";



const features = [
  {
    icon: <FaShippingFast />,
    title: "Fast Delivery",
    desc: "Quick delivery at your doorstep",
  },
  {
    icon: <FaShieldAlt />,
    title: "Best Quality",
    desc: "100% quality products",
  },
  {
    icon: <FaWallet />,
    title: "Easy Returns",
    desc: "Hassle free returns",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "We're here to help you",
  },
];

function Features() {
  return (
    <div className="features">
      {features.map((item, index) => (
        <div className="feature-card" key={index}>
          <div className="icon">{item.icon}</div>

          <div className="features-content">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Features;