// src/components/ProductCard.jsx
import { useNavigate } from 'react-router-dom';
export default function ProductCard({ product, categories }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const cat = categories.find(c => c.category_id === product.category_id);
  const isSoldOut = product.status === 'sold_out' || product.stock_qty === 0;
  const hasDiscount = product.discount_pct > 0;
  const salePrice = hasDiscount
    ? Math.round(product.selling_price * (1 - product.discount_pct / 100))
    : product.selling_price;

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.product_id}`)}
    >
      {/* ↓ This is the image section — replaces the emoji div */}
      <div className="product-card-img">
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          onError={(e) => {
            // fallback to emoji if image fails to load
            e.target.style.display = 'none';
            e.target.parentNode.innerHTML += product.emoji || '🌸';
          }}
        />
        {hasDiscount && !isSoldOut && (
          <div className="sale-tag">{product.discount_pct}% OFF</div>
        )}
        {isSoldOut && (
          <div className="sold-tag">Sold Out</div>
        )}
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
            <button
              className="btn btn-outline btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
            >
              + Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}