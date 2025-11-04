import React from "react";
import "../../css/general.css";
import "../../css/style.css";

export default function Catalog() {
  return (
    <section className="section-catalog" id="catalog">
      <div className="container">
        <div className="section-heading-container">
          <h2 className="heading-secondary">Catalog</h2>
          <p className="subheading">We provide happiness for these animals</p>
        </div>

        <div className="catalog-container">
          <div className="catalog">
            <img className="img-dog" src="img/catalog/dog.png" alt="dog" />
            <p className="catalog-des">dog</p>
          </div>
          <div className="catalog cat">
            <img className="img-cat" src="img/catalog/cat.png" alt="cat" />
            <p className="catalog-des">cat</p>
          </div>
          <div className="catalog">
            <img
              className="img-s-animals"
              src="img/catalog/small-animals.png"
              alt="small animals"
            />
            <p className="catalog-des">small animals</p>
          </div>
        </div>
      </div>
    </section>
  );
}
