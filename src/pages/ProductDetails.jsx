import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container section-padding text-center">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-primary" style={{marginTop: '2rem'}}>Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="product-details-page container section-padding">
      <div className="product-details-grid">
        <div className="product-image-container">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="product-info-container">
          <span className="product-category">{product.category}</span>
          <h1 className="product-name">{product.name}</h1>
          <p className="product-price-large">₹{product.price}</p>
          
          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <button 
            className="btn btn-primary add-to-cart-large"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <div className="product-features">
            <div className="feature">
              <ShieldCheck size={24} className="feature-icon" />
              <span>100% Authentic Handloom</span>
            </div>
            <div className="feature">
              <Truck size={24} className="feature-icon" />
              <span>Free Shipping Worldwide</span>
            </div>
            <div className="feature">
              <RotateCcw size={24} className="feature-icon" />
              <span>7 Days Return Policy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
