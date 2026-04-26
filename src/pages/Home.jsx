import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { Flower2, Leaf, HandHeart, Combine } from 'lucide-react';
import './Home.css';

const Home = () => {
  const featuredProducts = products.slice(0, 3);



  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content fade-in-up">
        </div>
      </section>

      {/* Main Actions */}
      <section className="main-actions-section">
        <div className="container">
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-hero-primary">Shop Collection</Link>
            <Link to="/custom-order" className="btn btn-hero-secondary">Customize Your Saree</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us section-padding">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <Combine className="feature-icon-large" />
              <h4>Handwoven Heritage</h4>
              <p>Authentic techniques passed down through generations</p>
            </div>
            <div className="feature-card">
              <Leaf className="feature-icon-large" />
              <h4>Pure Silk</h4>
              <p>100% genuine silk marked with quality assurance</p>
            </div>
            <div className="feature-card">
              <Flower2 className="feature-icon-large" />
              <h4>Timeless Designs</h4>
              <p>Classic aesthetics blended with contemporary elegance</p>
            </div>
            <div className="feature-card">
              <HandHeart className="feature-icon-large" />
              <h4>Supporting Artisans</h4>
              <p>Empowering weaving communities across India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="categories section-padding container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          <Link to="/shop?category=Pure Silk" className="category-card">
            <img src="https://images.unsplash.com/photo-1583391733958-d6e6ab67ade4?q=80&w=1915&auto=format&fit=crop" alt="Pure Silk" />
            <div className="category-overlay">
              <h3>Pure Silk</h3>
            </div>
          </Link>
          <Link to="/shop?category=Handloom" className="category-card">
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1974&auto=format&fit=crop" alt="Handloom" />
            <div className="category-overlay">
              <h3>Handloom</h3>
            </div>
          </Link>
          <Link to="/shop?category=Handmade" className="category-card">
            <img src="https://images.unsplash.com/photo-1634710173672-8d77a83d7fb8?q=80&w=1974&auto=format&fit=crop" alt="Handmade" />
            <div className="category-overlay">
              <h3>Handmade</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="collections section-padding container">
        <h2 className="section-title">Featured Collections</h2>
        <div className="categories-grid">
          <Link to="/shop?category=Wedding" className="category-card">
            <img src="https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?q=80&w=1974&auto=format&fit=crop" alt="Wedding Collection" />
            <div className="category-overlay">
              <h3>Wedding</h3>
            </div>
          </Link>
          <Link to="/shop?category=Festive" className="category-card">
            <img src="https://images.unsplash.com/photo-1583391733958-d6e6ab67ade4?q=80&w=1915&auto=format&fit=crop" alt="Festive Collection" />
            <div className="category-overlay">
              <h3>Festive</h3>
            </div>
          </Link>
          <Link to="/shop?category=Daily Wear" className="category-card">
            <img src="https://images.unsplash.com/photo-1589465885857-44edb59bbff2?q=80&w=1974&auto=format&fit=crop" alt="Daily Wear Collection" />
            <div className="category-overlay">
              <h3>Daily Wear</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products section-padding container">
        <h2 className="section-title">Featured Sarees</h2>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all-container">
          <Link to="/shop" className="btn btn-outline">View All Sarees</Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials section-padding">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <span className="rating">★★★★★</span>
              <p className="quote">"The Kanjeevaram silk I bought for my wedding was absolutely stunning. The quality is unmatched and it felt truly authentic. Highly recommend Sutrangi Silks!"</p>
              <h4 className="author">- Priya S.</h4>
            </div>
            <div className="testimonial-card">
              <span className="rating">★★★★★</span>
              <p className="quote">"I ordered a custom handloom saree and the design process was so smooth. The final piece exceeded my expectations. Beautiful craftsmanship."</p>
              <h4 className="author">- Anjali M.</h4>
            </div>
            <div className="testimonial-card">
              <span className="rating">★★★★★</span>
              <p className="quote">"Fast delivery and gorgeous packaging. The handpainted Tussar silk is now my favorite festive wear. Love what this brand stands for."</p>
              <h4 className="author">- Neha K.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Banner */}
      <section className="story-banner">
        <div className="container story-content">
          <h2>The Sutrangi Legacy</h2>
          <p>Every saree tells a story of heritage, passion, and unparalleled craftsmanship. We work directly with master weavers across India to bring you authentic pieces that celebrate our rich cultural tapestry.</p>
          <Link to="/about" className="btn btn-primary">Read Our Story</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
