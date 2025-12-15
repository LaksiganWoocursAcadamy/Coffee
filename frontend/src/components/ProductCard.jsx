import { Card, Button } from "react-bootstrap";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <Card className="menu-card">
      <Card.Img variant="top" src={product.image} className="menu-card-img" />
      <Card.Body>
        <Card.Title className="menu-card-title">{product.name}</Card.Title>
        <Card.Text className="menu-card-price">Rs. {product.price}</Card.Text>
        <Button className="menu-card-btn">Add to Cart</Button>
      </Card.Body>
    </Card>
  );
}
