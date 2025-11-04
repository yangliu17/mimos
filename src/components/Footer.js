import React from "react";
import "../css/general.css";
import "../css/style.css";

export default function Footer() {
  return (
    <footer class="footer">
      <div class="container footer-container">
        <ul class="footer-nav">
          <li>
            <a class="nav-link footer-nav" href="#">
              Home
            </a>
          </li>
          <li>
            <a class="nav-link footer-nav" href="#catalog">
              Catalog
            </a>
          </li>
          <li>
            <a class="nav-link footer-nav" href="#products">
              Featured
            </a>
          </li>
          <li>
            {" "}
            <a class="nav-link footer-nav" href="#about">
              Our story
            </a>
          </li>
          <li>
            <a class="nav-link footer-nav" href="#testimonials">
              Testimonials
            </a>
          </li>
          <li>
            <a class="nav-link footer-nav" href="#contact">
              Contact us
            </a>
          </li>
        </ul>

        <a href="#" class="footer-logo">
          <img src="/img/footer-logo.png" alt="Mimos logo" />
          Mimos
        </a>

        <a class="footer-email" href="mailto:info@mimospet.ca">
          info@mimospet.ca
        </a>

        <ul class="footer-socials">
          <li>
            <a
              href="https://www.instagram.com/mimos_pet_life/?igsh=MWx2N2diZWp0MnZhMw%3D%3D&utm_source=qr#"
              target="_blank"
            >
              <ion-icon class="social-icon" name="logo-instagram"></ion-icon>
            </a>
          </li>
          <li>
            <a href="https://www.youtube.com/@MimosPetSupplies" target="_blank">
              <ion-icon class="social-icon" name="logo-youtube"></ion-icon>
            </a>
          </li>
          <li>
            <a href="#">
              <ion-icon class="social-icon" name="logo-twitter"></ion-icon>
            </a>
          </li>
          <li>
            <a href="#">
              <ion-icon class="social-icon" name="logo-tiktok"></ion-icon>
            </a>
          </li>
          <li>
            <a href="#">
              <ion-icon class="social-icon" name="logo-wechat"></ion-icon>
            </a>
          </li>
        </ul>

        <p class="copyright">
          Copyright &copy; <span class="year">2025</span> by Mimos,Inc. All
          rights reserved.
        </p>
      </div>

      <img src="/img/footer-img.png" alt="footer img" class="footer-img" />
    </footer>
  );
}
