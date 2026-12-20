import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const CommonIssues = () => {
  const issues = [
    {
      question: "How do I create an account?",
      answer:
        "Click the Sign Up option and enter the required details to create your account.",
    },
    {
      question: "How do I find a product?",
      answer:
        "Use the search bar or browse the available product categories to find your required items.",
    },
    {
      question: "How do I add products to my cart?",
      answer:
        "Select a product and click the Add to Cart option to include it in your shopping cart.",
    },
    {
      question: "How do I manage my cart?",
      answer:
        "Open your cart to update product quantities or remove items you no longer need.",
    },
    {
      question: "How do I save my favourite products?",
      answer:
        "Click the wishlist icon on a product to save it to your wishlist.",
    },
    {
      question: "Why can't I log in?",
      answer:
        "Check that your email or username and password are correct. If the issue continues, contact support.",
    },
    {
      question: "How can I contact support?",
      answer:
        "Visit the Contact Us page to find the available support details.",
    },
  ];

  return (
    <>
      <Header />

      <PageTransition>
        <div className="common-issues-page">
          <section className="issues-hero">
            <h1>Common Issues</h1>
            <p>Find answers to common questions about using Digi Store.</p>
          </section>

          <section className="issues-content">
            <h2>Frequently Asked Questions</h2>
            <p className="issues-subtitle">
              Quick answers to help you shop with ease.
            </p>

            <div className="issues-list">
              {issues.map((issue, index) => (
                <details className="issue-item" key={index}>
                  <summary>{issue.question}</summary>
                  <p>{issue.answer}</p>
                </details>
              ))}
            </div>

            <div className="issues-help">
              <h3>Still Need Help?</h3>
              <p>
                If you cannot find the answer you need, visit our Contact Us
                page for assistance.
              </p>
            </div>
          </section>
        </div>
      </PageTransition>

      <Footer />
    </>
  );
};

export default CommonIssues;
