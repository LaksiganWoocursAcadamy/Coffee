import { useState, useEffect } from "react";
import { Card, Button, Form, Container } from "react-bootstrap";
import api from "../api/api"; 
import "./Review.css";

export default function ReviewSection() {
  const [reviews, setReviews] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    api.get("/reviews")
      .then(res => setReviews(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleAddReview = async () => {
    if (!name.trim() || !newComment.trim()) return alert("Enter name and comment");
    try {
      const res = await api.post("/reviews", { name, comment: newComment });
      setReviews([res.data, ...reviews]);
      setNewComment("");
      setName("");
    } catch (err) {
      console.error(err);
      alert("Failed to submit review");
    }
  };

  const handleLike = async (id) => {
    try {
      const res = await api.put(`/reviews/${id}/like`);
      setReviews(reviews.map(r => r._id === id ? res.data : r));
    } catch (err) {
      console.error(err);
      alert("Failed to like review");
    }
  };

  return (
    <Container className="review-section">
      <h2 className="section-title text-center">Customer Reviews</h2>

      <Form className="mb-4 d-flex gap-2 flex-wrap justify-content-center">
        <Form.Control
          type="text"
          placeholder="Your name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-auto"
        />
        <Form.Control
          type="text"
          placeholder="Write your review..."
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
          className="w-auto"
        />
        <Button variant="warning" onClick={handleAddReview}>Submit</Button>
      </Form>

      <div className="reviews-slider">
        {reviews.map((r) => (
          <Card key={r._id} className="review-card mb-3">
            <Card.Body className="d-flex flex-column align-items-start">
              <div className="d-flex justify-content-between w-100 mb-2">
                <h6>{r.name}</h6>
                <small className="text-muted">{new Date(r.createdAt).toLocaleString()}</small>
              </div>
              <p>{r.comment}</p>
              <Button
                variant="outline-warning"
                size="sm"
                onClick={() => handleLike(r._id)}
              >
                ❤️ {r.likes}
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </Container>
  );
}
