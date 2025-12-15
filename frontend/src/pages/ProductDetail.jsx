import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import api from "../api/api";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <Container>Loading...</Container>;

  return (
    <Container className="my-4">
      <h2>{product.name}</h2>
      <img src={product.image || "https://via.placeholder.com/250"} alt={product.name} className="img-fluid mb-3"/>
      <p>Price: ${product.price}</p>
      <Button variant="success">Add to Cart</Button>
    </Container>
  );
}
