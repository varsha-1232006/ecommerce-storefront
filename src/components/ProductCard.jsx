
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </Link>
      <div className="product-info">
        <p className="category">
          {product.category}
        </p>
        <h3>{product.title}</h3>
        <div className="rating">
          <span>★</span>
          {product.rating?.rate ?? "N/A"}
          <small>
            ({product.rating?.count ?? 0} reviews)
          </small>
        </div>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
        <Link
          to={`/product/${product.id}`}
          className="details-link"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}
