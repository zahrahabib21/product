import { Link } from "react-router-dom";
import { products } from "../data/products";
import "./ProductList.css";

const ProductList = () => {
  return (
    <div className="product-list">
      <h2 className="product-list-title">
        All Products <span className="product-count">({products.length})</span>
      </h2>
      
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-icon-wrapper">
              <span className="product-icon">
                {product.category === "Laptops" && "💻"}
                {product.category === "Smartphones" && "📱"}
                {product.category === "Audio" && "🎧"}
                {product.category === "Tablets" && "📱"}
                {product.category === "Wearables" && "⌚"}
              </span>
            </div>
            
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <span className="product-category">{product.category}</span>
              <p className="product-price">${product.price.toFixed(2)}</p>
              <p className="product-description">
                {product.description.substring(0, 60)}...
              </p>
              
              <Link to={`/products/${product.id}`} className="view-details-btn">
                View Details
                <span className="btn-arrow">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;