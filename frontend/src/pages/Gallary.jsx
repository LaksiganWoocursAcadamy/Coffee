import React, { useState } from "react";
import "./Gallery.css";

export default function Gallery() {
  const [images, setImages] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImgs = files.map((f) => URL.createObjectURL(f));
    setImages([...images, ...newImgs]);
  };

  return (
    <div className="gallery-wrapper">
      <h2 className="gallery-title">Customer Gallery</h2>

      <div className="upload-area">
        <label className="upload-btn">
          Upload Photos
          <input type="file" multiple accept="image/*" onChange={handleUpload} />
        </label>
      </div>

      {/* Horizontal scroll row */}
      <div className="gallery-scroll">
        {images.length === 0 ? (
          <p className="no-photos">No photos uploaded yet</p>
        ) : (
          <div className="gallery-row">
            {images.map((img, index) => (
              <div className="photo-box" key={index}>
                <img src={img} alt="uploaded" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
