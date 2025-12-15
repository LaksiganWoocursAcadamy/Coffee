import { Container, Table, Button } from "react-bootstrap";

export default function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const removeItem = (id) => {
    const newCart = cart.filter(item => item._id !== id);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.location.reload();
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Container className="my-4">
      <h1>Your Cart</h1>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td><Button variant="danger" size="sm" onClick={() => removeItem(item._id)}>X</Button></td>
                </tr>
              ))}
            </tbody>
          </Table>
          <h4>Total: ${total}</h4>
          <Button variant="primary">Checkout</Button>
        </>
      )}
    </Container>
  );
}
