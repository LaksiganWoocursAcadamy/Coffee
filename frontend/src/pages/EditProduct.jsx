import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";
import api from "../api/api";

export default function EditProduct() {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => {
      setName(res.data.name);
      setPrice(res.data.price);
    });
  }, [id]);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    if (image) formData.append("image", image);

    try {
      await api.put(`/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Product updated!");
      window.location = "/admin/products";

    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <Container className="my-4">
      <h2>Edit Product</h2>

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
          <Form.Label>Image (optional)</Form.Label>
          <Form.Control type="file" onChange={e => setImage(e.target.files[0])} />
        </Form.Group>

        <Button type="submit" className="mt-4">Update Product</Button>
      </Form>
    </Container>
  );
}
