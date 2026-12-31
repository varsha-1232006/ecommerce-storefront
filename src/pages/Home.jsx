import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProduct";
export default function Home() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products/categories"
        );
        if (!response.ok) {
          throw new Error("Unable to load categories");
        }
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error(err.message);
      }
    }
    fetchCategories();
  }, []);
  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (search.trim()) {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }
    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [products, search, category, sort]);
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO MARKETLY</p>
          <h1> Discover Your <br />
          <span>Perfect Style.</span>
          </h1>
          <p>Explore amazing products and find everything you need in one place. </p>
          <a href="#products" className="hero-btn">
            Explore Products →
          </a>
        </div>
        <div className="hero-decoration">
          <span>✦</span>
          <span>SHOP SMART</span>
        </div>
      </section>
      <section className="store-section" id="products">
        <div className="section-heading">
          <div>
            <p className="section-tag">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>
          <p className="result-count">
            {products.length} Products Available
          </p>
        </div>
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading amazing products...</p>
          </div>
        )}
        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        )}
        {!loading && !error && (
          <>
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="empty-results">
                <h3>No products found!</h3>
                <p>Try another search or category.</p>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
