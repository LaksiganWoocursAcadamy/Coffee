import { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import api from "../api/api";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("image", image);

    try {
      await api.post("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Product added!");
      window.location = "/admin/products";

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <Container className="my-4">
      <h2>Add Product</h2>

      <Form onSubmit={submitHandler}>
        <Form.Group>
          <Form.Label>Name</Form.Label>
          <Form.Control value={name} onChange={e => setName(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mt-3">
          <Form.Label>Price</Form.Label>
          <Form.Control value={price} onChange={e => setPrice(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mt-3">
          <Form.Label>Image</Form.Label>
          <Form.Control type="file" onChange={e => setImage(e.target.files[0])} required />
        </Form.Group>

        <Button type="submit" className="mt-4">Add Product</Button>
      </Form>
    </Container>
  );
}
