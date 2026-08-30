import React, { useState } from 'react';

const ImageSlider = ({ images, initialIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const next = () =>
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prev = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <button onClick={prev} style={{ marginRight: '8px' }}>←</button>
      <span>{currentIndex + 1} / {images.length}</span>
      <button onClick={next} style={{ marginLeft: '8px' }}>→</button>
      <img
        src={images[currentIndex]}
        alt="product"
        style={{ width: '100%', marginTop: '8px', borderRadius: '8px' }}
      />
    </div>
  );
};

export default ImageSlider;
