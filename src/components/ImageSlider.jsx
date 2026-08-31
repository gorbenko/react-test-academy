import { useState, useEffect } from 'react';

const ImageSlider = ({ images, initialIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const totalImages = images.length;

  const next = () =>
    setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  const prev = () =>
    setCurrentIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(next, 10000);

    return () => clearInterval(timer);
  }, [totalImages]);

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <button onClick={prev} style={{ marginRight: '8px' }}>←</button>
      <span>{currentIndex + 1} / {totalImages}</span>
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
