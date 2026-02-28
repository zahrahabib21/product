import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="not-found-container">
        <div className="not-found-content">
          <span className="not-found-icon">🔍</span>
          <h2>Product Not Found</h2>
          <p>Sorry, we couldn't find the product you're looking for.</p>
          <Link to="/products" className="back-link">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>
      
      <div className="product-details-card">
        <div className="product-details-icon">
          <span className="details-icon">
            {product.category === "Laptops" && "💻"}
            {product.category === "Smartphones" && "📱"}
            {product.category === "Audio" && "🎧"}
            {product.category === "Tablets" && "📱"}
            {product.category === "Wearables" && "⌚"}
          </span>
        </div>
        
        <div className="product-details-info">
          <h1 className="details-name">{product.name}</h1>
          
          <div className="details-section">
            <span className="details-label">Category</span>
            <span className="details-value category-badge">{product.category}</span>
          </div>
          
          <div className="details-section">
            <span className="details-label">Price</span>
            <span className="details-value price">${product.price.toFixed(2)}</span>
          </div>
          
          <div className="details-section">
            <span className="details-label">Description</span>
            <p className="details-value description">{product.description}</p>
          </div>
          
          <div className="details-actions">
            <Link to="/products" className="view-all-btn">
              View All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;