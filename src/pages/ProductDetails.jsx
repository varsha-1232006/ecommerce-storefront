import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error("Product not found");
        }
        const data = await response.json();
        if (!data || !data.id) {
          throw new Error("Product not found");
        }
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchProduct();
    return () => controller.abort();
  }, [id]);
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }
  if (error || !product) {
    return (
      <div className="empty-results">
        <h2>Product not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }
  return (
    <main className="details-page">

      <Link to="/" className="back-link">
        ← Back to Products
      </Link>
      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <p className="category">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="rating">
            <span>★</span>
            {product.rating?.rate ?? "N/A"}
            <small>
              ({product.rating?.count ?? 0} reviews)
            </small>
          </div>
          <h2 className="details-price">
            ${product.price.toFixed(2)}
          </h2>
          <h3>Product Description</h3>
          <p className="description">
            {product.description}
          </p>
          <button
            className="primary-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <p className="delivery-note">
            ✓ Quality products | ✓ Easy shopping
          </p>
        </div>
      </div>
    </main>
  );
}
