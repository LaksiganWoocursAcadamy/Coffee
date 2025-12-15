import React from "react";
import About from "./About";
import Menu from "./Menu";
import ReviewSection from "./ReviewSection";
import Gallary from "./Gallary";
import "./Home.css";
import coffeeVideo from "../assets/3982860-uhd_3840_2160_30fps.mp4";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section id="home" className="home-hero">
       <video autoPlay loop muted playsInline className="bg-video">
  <source src={coffeeVideo} type="video/mp4" />
</video>

<div className="hero-overlay"></div>  {/* Black overlay above video */}
<div className="hero-content">
  <h1>Welcome to Coffee Shop</h1>
  <p>Your daily dose of aroma and freshness ☕</p>
   <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">Explore Menu</a>
            <a href="#gallery" className="btn btn-secondary">Our Gallery</a>
          </div>
</div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about">
        <About />
      </section>

      {/* MENU SECTION */}
      <section id="menu">
        <Menu />
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews">
        <ReviewSection />
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery">
        <Gallary />
      </section>
    </div>
  );
}
