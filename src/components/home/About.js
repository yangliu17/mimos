import React from "react";
import "../../css/general.css";
import "../../css/style.css";

export default function About() {
  return (
    <section className="section-about" id="about">
      <div className="container">
        <div className="section-heading-container">
          <h2 className="heading-secondary">Our Story</h2>
          <p className="subheading">Every pet deserves extra love</p>
        </div>

        <div className="about-content-container">
          <div className="about-img-box">
            <img
              className="about-img"
              src="img/about-img.png"
              alt="about img"
            />
          </div>
          <div className="about-text-box">
            <p className="about-des">
              At Mimos, we started as pet parents searching for better — safer,
              kinder and longer-lasting products for the animals we love.
            </p>
            <p className="about-des">
              Today, we proudly work with retailers and families to deliver
              thoughtfully-designed supplies that put pets’ happiness and
              well-being first.
            </p>

            <a
              href="https://mimospet.ca/about"
              className="view-all about-btn"
              target="_blank"
            >
              Know more <ion-icon class="view-icon" name="arrow-forward" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
