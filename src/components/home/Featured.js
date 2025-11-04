import React from "react";
import { useRef, useState } from "react";
import "../../css/general.css";
import "../../css/style.css";

export default function Featured() {
  const productsRef = useRef(null);
  const [idx, setIdx] = useState(0);

  const slideLeft = () => {
    if (idx > 0) setIdx((prev) => prev - 1);
  };

  const slideRight = () => {
    const productCount = productsRef.current?.children.length || 0;
    if (idx < productCount - 1) setIdx((prev) => prev + 1);
  };
  return (
    <section className="section-featured" id="products">
      <div className="container">
        <div className="section-heading-container">
          <h2 className="heading-secondary">Featured</h2>
          <p className="subheading">Top products loved by pets</p>
        </div>

        <div className="products-display">
          <ion-icon
            id="display-arrow-left"
            class="display-arrow"
            name="chevron-back-outline"
            onClick={slideLeft}
          ></ion-icon>

          <div className="display-box">
            <div
              className="products-container"
              ref={productsRef}
              style={{ transform: `translateX(${-idx * 28.5}rem)` }}
            >
              <div className="product-card">
                <img
                  src="img/products/1.png"
                  alt="product"
                  className="product-img"
                />
                <p className="product-name">Double rope braided cat bed</p>
              </div>
              <div className="product-card">
                <img
                  src="img/products/2.png"
                  alt="product"
                  className="product-img"
                />
                <p className="product-name">Dopamine pet saddle</p>
              </div>
              <div className="product-card">
                <img
                  src="img/products/3.png"
                  alt="product"
                  className="product-img"
                />
                <p className="product-name">Heart-shaped pet slow food plate</p>
              </div>
              <div className="product-card">
                <img
                  src="img/products/4.png"
                  alt="product"
                  className="product-img"
                />
                <p className="product-name">Purple dog chew toy</p>
              </div>
              <div className="product-card">
                <img
                  src="img/products/5.png"
                  alt="product"
                  className="product-img"
                />
                <p className="product-name">Pink pet leash</p>
              </div>
            </div>
          </div>

          <ion-icon
            id="display-arrow-right"
            class="display-arrow"
            name="chevron-forward-outline"
            onClick={slideRight}
          ></ion-icon>
        </div>

        <a
          href="https://mimospet.ca/products"
          className="view-all"
          target="_blank"
        >
          See all products <ion-icon class="view-icon" name="arrow-forward" />
        </a>
      </div>
    </section>
  );
}
