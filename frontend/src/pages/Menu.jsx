import { useEffect, useState, useRef } from "react";
import { Container } from "react-bootstrap";
import api from "../api/api";
import "./Menu.css"; 

export default function Menu() {
  const [products, setProducts] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="menu-section">
      <div className="menu-overlay"></div>

      <Container className="text-center py-5">
        <h1 className="menu-title">Our Coffee Menu</h1>

        <div className="menu-slider-container">
          <button className="nav-btn left" onClick={scrollLeft}>❮</button>

          <div className="menu-slider" ref={sliderRef}>
            {products.map((p) => (
              <div className="menu-card" key={p._id}>
                
                <img src={p.image} alt={p.name} className="menu-card-img" />

                <h5 className="menu-card-title">{p.name}</h5>
                <p className="menu-card-price">Rs. {p.price}</p>

                {/* ✔ More About Button Added */}
                <button 
                  className="more-btn"
                  onClick={() => alert(`About: ${p.description || "No description available"}`)}
                >
                  More About
                </button>

              </div>
            ))}
          </div>

          <button className="nav-btn right" onClick={scrollRight}>❯</button>
        </div>
      </Container>
    </div>
  );
}
