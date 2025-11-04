import React from "react";
import "../../css/general.css";
import "../../css/style.css";

export default function Testimonials() {
  return (
    <section className="section-testimonials" id="testimonials">
      <div className="container">
        <div className="section-heading-container">
          <h2 className="heading-secondary">Testimonials</h2>
          <p className="subheading">
            See what our clients are saying about Mimos
          </p>
        </div>

        <div className="testimonials-container">
          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src="img/customers/customer-1.jpg"
                alt="customer"
                className="testimonial-user-img"
              />
              <div className="testimonial-user-info">
                <p className="user-name">May Dhan</p>
                <p className="user-city">@Montreal</p>
              </div>
              <p className="user-title">Sr. Buyer</p>
            </div>
            <div className="testimonial-content">
              <p className="testimonial-description">
                I found the ⭐️ perfect treats and toys for my two rescue dogs
                here.
                <br />
                <br />
                Fast shipping 🚀 and great quality supplies!
                <br />
                <br />
              </p>

              <div className="testimonial-info">
                <img
                  src="img/customers/customer-logo/customer-logo-1.png"
                  alt="user company"
                  className="testimonial-user-logo"
                />
                <p className="testimonial-date">Dec 08, 2024</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src="img/customers/customer-2.jpg"
                alt="customer"
                className="testimonial-user-img"
              />
              <div className="testimonial-user-info">
                <p className="user-name">Taylor Brooks</p>
                <p className="user-city">@Montreal</p>
              </div>
              <p className="user-title">Store Manager</p>
            </div>
            <div className="testimonial-content">
              <p className="testimonial-description">
                Their service is always reliable and products 📦 consistently
                high-quality.
                <br />
                <br />
              </p>

              <div className="testimonial-info">
                <img
                  src="img/customers/customer-logo/customer-logo-2.png"
                  alt="user company"
                  className="testimonial-user-logo"
                />
                <p className="testimonial-date">Nov 12, 2024</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src="img/customers/customer-4.jpg"
                alt="customer"
                className="testimonial-user-img"
              />
              <div className="testimonial-user-info">
                <p className="user-name">Riley Bennett</p>
                <p className="user-city">@Ottawa</p>
              </div>
              <p className="user-title">Brand Manager</p>
            </div>
            <div className="testimonial-content">
              <p className="testimonial-description">
                We've grown 🐶 fast with their help—great turnaround time, smart
                packaging, and truly reliable fulfillment and service.
                <br />
                <br />
              </p>

              <div className="testimonial-info">
                <img
                  src="img/customers/customer-logo/customer-logo-1.png"
                  alt="user company"
                  className="testimonial-user-logo"
                />
                <p className="testimonial-date">Jun 08, 2025</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src="img/customers/customer-5.jpg"
                alt="customer"
                className="testimonial-user-img"
              />
              <div className="testimonial-user-info">
                <p className="user-name">Casey Lee</p>
                <p className="user-city">@Toronto</p>
              </div>
              <p className="user-title">Store Owner</p>
            </div>
            <div className="testimonial-content">
              <p className="testimonial-description">
                Their team ⭐️ always delivers high-demand items fast, and
                perfectly packaged. Been working with them 🚚 for years—never
                disappointed once.
                <br />
                <br />
              </p>

              <div className="testimonial-info">
                <img
                  src="img/customers/customer-logo/customer-logo-3.png"
                  alt="user company"
                  className="testimonial-user-logo"
                />
                <p className="testimonial-date">May 01, 2024</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src="img/customers/customer-6.jpg"
                alt="customer"
                className="testimonial-user-img"
              />
              <div className="testimonial-user-info">
                <p className="user-name">Jordan Taylor</p>
                <p className="user-city">@Montreal</p>
              </div>
              <p className="user-title">Inventory Manager</p>
            </div>
            <div className="testimonial-content">
              <p className="testimonial-description">
                Their inventory system 🚀 is efficient, accurate, and helps
                prevent stockouts while improving workflow daily.
                <br />
                <br />
                Stock updates are timely. Reliable? Absolutely!
              </p>

              <div className="testimonial-info">
                <img
                  src="img/customers/customer-logo/customer-logo-2.png"
                  alt="user company"
                  className="testimonial-user-logo"
                />
                <p className="testimonial-date">Dec 23, 2024</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src="img/customers/customer-3.jpg"
                alt="customer"
                className="testimonial-user-img"
              />
              <div className="testimonial-user-info">
                <p className="user-name">Alex Morgan</p>
                <p className="user-city">@Montreal</p>
              </div>
              <p className="user-title">Store Manager</p>
            </div>
            <div className="testimonial-content">
              <p className="testimonial-description">
                Our store ⭐️ depends on their timely deliveries and
                consistently excellent product quality.
                <br />
                <br />
              </p>

              <div className="testimonial-info">
                <img
                  src="img/customers/customer-logo/customer-logo-3.png"
                  alt="user company"
                  className="testimonial-user-logo"
                />
                <p className="testimonial-date">Aug 03, 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
