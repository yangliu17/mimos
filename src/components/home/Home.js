import React from "react";
import "../../css/general.css";
import "../../css/style.css";
import Hero from "./Hero";
import Trusted from "./Trusted";
import Catalog from "./Catalog";
import Featured from "./Featured";
import About from "./About";
import Advantages from "./Advantages";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import Gallery from "./Gallery";
import Footer from "../Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <Trusted />
      <Catalog />
      <Featured />
      <About />
      <Advantages />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
