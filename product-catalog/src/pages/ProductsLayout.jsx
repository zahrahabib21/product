import { Outlet } from "react-router-dom";
import "./ProductsLayout.css";

const ProductsLayout = () => {
  return (
    <div className="products-layout">
      <div className="products-header">
        <h1 className="products-title">Our Products</h1>
        <p className="products-description">
          Browse our collection of high-quality products. 
          Click on any product to view detailed information.
        </p>
        <div className="filter-placeholder">
          <span className="filter-icon">🔍</span>
          <span>Filter by category coming soon...</span>
        </div>
      </div>
      
      <div className="products-content">
        <Outlet />
      </div>
    </div>
  );
};

export default ProductsLayout;