import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useShop();

  const handleImageError = () => {
    setImageError(true);
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={imageError ? 'https://via.placeholder.com/400x400?text=Jewelry' : product.image}
          alt={product.title}
          className="product-image"
          onError={handleImageError}
          loading="lazy"
        />
        <button 
          className="quick-add-btn"
          onClick={handleAddToCart}
          aria-label="Add to cart"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">₹{product.price.toLocaleString()}</p>
        {!product.inStock && (
          <span className="out-of-stock">Out of Stock</span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
