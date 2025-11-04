import React from "react";
import { Link } from "react-router-dom";
import "../../css/general.css";
import "../../css/style.css";
import HomeHeader from "./HomeHeader";

export default function Hero() {
  return (
    <section className="section-hero">
      <video className="hero-bg-video" autoPlay muted loop playsinline>
        <source src="/img/mimos-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="video-filter"></div>

      <HomeHeader />

      <div className="hero">
        <div className="hero-text-box">
          <div className="hero-cta">
            <Link to="/products" target="_blank">
              Check our warehouse details
              <ion-icon class="hero-cta-icon" name="arrow-forward"></ion-icon>
            </Link>
          </div>
          <h1 className="heading-primary hero-heading">
            Everything Your Pet Needs
            <br /> All in One Place
          </h1>
        </div>
      </div>
    </section>
  );
}
