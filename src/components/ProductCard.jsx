// src/components/ProductCard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/CartContext';

const BG_CLASSES = ['bg-1', 'bg-2', 'bg-3', 'bg-4', 'bg-5', 'bg-6'];

export default function ProductCard({ product, categories }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const cat = categories.find(c => c.category_id === product.category_id);
  const isSoldOut = product.status === 'sold_out' || product.stock_qty === 0;
  const hasDiscount = product.discount_pct > 0;
  const salePrice = hasDiscount
    ? Math.round(product.selling_price * (1 - product.discount_pct / 100))
    : product.selling_price;

  const images = product.images || [product.image];
  const currentImage = images[imageIndex] || product.image;

  useEffect(() => {
    let interval;
    if (isHovering && images.length > 1) {
      interval = setInterval(() => {
        setImageIndex(prev => (prev + 1) % images.length);
      }, 600);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isHovering, images.length]);

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setImageIndex(0);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.product_id}`)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`product-card-img ${BG_CLASSES[product.product_id % 6]}`}>
        {currentImage ? (
          <img key={`${product.product_id}-${imageIndex}`} src={currentImage} alt={product.name} className="product-card-photo" />
        ) : (
          <div className="image-placeholder">Image coming soon</div>
        )}
        {hasDiscount && !isSoldOut && (
          <div className="sale-tag">{product.discount_pct}% OFF</div>
        )}
        {isSoldOut && <div className="sold-tag">Sold Out</div>}
      </div>
      <div className="product-card-body">
        <div className="product-card-cat">{cat?.name}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-desc">{product.desc}</div>
        <div className="product-card-footer">
          <div className="product-price">
            {hasDiscount && (
              <span className="original">
                ₱{product.selling_price.toLocaleString()}
              </span>
            )}
            <span className={hasDiscount ? 'sale' : ''}>
              ₱{salePrice.toLocaleString()}
            </span>
          </div>
          {!isSoldOut && (
            <button className="btn btn-outline btn-sm" onClick={handleAddToCart}>
              + Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}