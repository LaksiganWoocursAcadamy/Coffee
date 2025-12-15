import { useEffect, useState } from "react";
import { Container, Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function AdminPanel() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete product?")) return;

    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
    } catch (err) {
      if (err.response) {
        alert("Server error: " + JSON.stringify(err.response.data));
      } else if (err.request) {
        alert("No response from server");
      } else {
        alert("Error: " + err.message);
      }
    }
  };

  return (
    <Container className="my-4">
      <h1>Admin Panel</h1>

      <Button variant="success" className="mb-3" onClick={() => navigate("/admin/add-product")}>
        Add Product
      </Button>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td><img src={p.image} alt="" width="60" /></td>

              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => navigate(`/admin/edit-product/${p._id}`)}
                >
                  Edit
                </Button>

                <Button variant="danger" size="sm" onClick={() => deleteProduct(p._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}
