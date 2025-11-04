import React from "react";
import "../../css/general.css";
import "../../css/style.css";

export default function Gallery() {
  return (
    <section className="section-gallery">
      <div className="container">
        <div className="gallery">
          {/* <!-- gallery column 1 --> */}
          <div className="column up cl-1">
            <div className="column-inner">
              <img src="img/gallery/1.jpg" />
              <img src="img/gallery/2.jpg" />
              <img src="img/gallery/3.jpg" />
              <img src="img/gallery/4.jpg" />

              <img src="img/gallery/1.jpg" />
              <img src="img/gallery/2.jpg" />
              <img src="img/gallery/3.jpg" />
              <img src="img/gallery/4.jpg" />
            </div>
          </div>
          {/* <!-- gallery column 2 --> */}
          <div className="column down cl-2">
            <div className="column-inner">
              <img src="img/gallery/5.jpg" />
              <img src="img/gallery/6.jpg" />
              <img src="img/gallery/7.jpg" />

              <img src="img/gallery/5.jpg" />
              <img src="img/gallery/6.jpg" />
              <img src="img/gallery/7.jpg" />
            </div>
          </div>

          {/* <!-- gallery column 3 --> */}
          <div className="column up cl-3">
            <div className="column-inner">
              <img src="img/gallery/8.jpg" />
              <img src="img/gallery/9.jpg" />
              <img src="img/gallery/10.jpg" />

              <img src="img/gallery/8.jpg" />
              <img src="img/gallery/9.jpg" />
              <img src="img/gallery/10.jpg" />
            </div>
          </div>
          {/* <!-- gallery column 4 --> */}
          <div className="column down cl-4">
            <div className="column-inner">
              <img src="img/gallery/11.jpg" />
              <img src="img/gallery/12.jpg" />
              <img src="img/gallery/1.jpg" />
              <img src="img/gallery/2.jpg" />

              <img src="img/gallery/11.jpg" />
              <img src="img/gallery/12.jpg" />
              <img src="img/gallery/1.jpg" />
              <img src="img/gallery/2.jpg" />
            </div>
          </div>

          {/* <!-- gallery column 5 --> */}
          <div className="column up cl-5">
            <div className="column-inner">
              <img src="img/gallery/3.jpg" />
              <img src="img/gallery/4.jpg" />
              <img src="img/gallery/5.jpg" />

              <img src="img/gallery/3.jpg" />
              <img src="img/gallery/4.jpg" />
              <img src="img/gallery/5.jpg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
