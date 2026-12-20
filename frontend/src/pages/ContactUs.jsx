import React, { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess("Your message has been submitted successfully in this demo.");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <Header />

      <PageTransition>
        <div className="contact-page">
          <div className="contact-heading">
            <h1>Contact Us</h1>
            <p>Have a question or need help? We are here to assist you.</p>
          </div>

          <div className="contact-container">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>
                Contact us for help with products, orders, or your JP Mart
                account.
              </p>

              <div className="contact-item">
                <span className="contact-icon">✉</span>
                <div>
                  <h3>Email</h3>
                  <p>support@jpmart.com</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">☎</span>
                <div>
                  <h3>Phone</h3>
                  <p>+91 6379475079</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">⌖</span>
                <div>
                  <h3>Customer Support</h3>
                  <p>Monday – Saturday</p>
                </div>
              </div>

              <div className="contact-help">
                <h3>Need quick help?</h3>
                <p>
                  Visit our <Link to="/commonissues">Common Issues</Link> page
                  to find answers to frequently asked questions.
                </p>
              </div>
            </div>

            <div className="contact-form-section">
              <h2>Send Us a Message</h2>

              {success && <p className="contact-success">{success}</p>}

              <form onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="Enter the subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you?"
                    value={form.message}
                    onChange={handleChange}
                    rows="5"
                    required
                  />
                </div>

                <button type="submit" className="contact-submit">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </PageTransition>

      <Footer />
    </>
  );
};

export default ContactUs;
