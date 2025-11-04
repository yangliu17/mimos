import { React, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../../css/general.css";
import "../../css/style.css";

export default function HomeHeader() {
  const headerRef = useRef(null);

  // 控制 header 固定在屏幕上方的
  useEffect(() => {
    const fixHeader = () => {
      if (!headerRef.current) return;

      if (window.scrollY > headerRef.current.offsetHeight + 150) {
        headerRef.current.classList.add("active");
      } else {
        headerRef.current.classList.remove("active");
      }
    };

    window.addEventListener("scroll", fixHeader);

    return () => {
      window.removeEventListener("scroll", fixHeader);
    };
  }, []);

  // 控制 smooth scrolling 的 useEffect
  useEffect(() => {
    const allLinks = document.querySelectorAll(".nav-link");

    const handleClick = (e, link) => {
      e.preventDefault();
      const href = link.getAttribute("href");

      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      if (href !== "#" && href.startsWith("#")) {
        const sectionEl = document.querySelector(href);
        sectionEl.scrollIntoView({ behavior: "smooth" });
      }

      if (link.classList.contains("main-nav-link")) {
        const headerEl = document.querySelector(".header");
        headerEl.classList.toggle("nav-open");
      }
    };

    allLinks.forEach((link) => {
      link.addEventListener("click", (e) => handleClick(e, link));
    });

    return () => {
      allLinks.forEach((link) => {
        link.replaceWith(link.cloneNode(true)); // cleanup
      });
    };
  }, []);

  return (
    <header ref={headerRef} className="header">
      <div className="header-container">
        <nav className="main-nav">
          <ul className="main-nav-list">
            <li>
              <a href="#" className="nav-link main-nav-link">
                Home
              </a>
            </li>
            <li>
              <a href="#products" className="nav-link main-nav-link">
                Bestseller
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link main-nav-link">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link main-nav-link">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <p className="logo">Mimos</p>

        <nav>
          <ul className="main-nav-list sub-nav-list">
            <li>
              <Link to="/account" className="main-nav-link">
                <ion-icon class="nav-icon" name="person-outline"></ion-icon>
              </Link>
            </li>
            <li>
              <Link to="/account/cart" className="main-nav-link">
                <ion-icon class="nav-icon" name="cart-outline"></ion-icon>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
