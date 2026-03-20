import { useEffect, useMemo, useState } from "react";
import "./App.css";
import FilterBar from "./components/FilterBar";
import ProductCard from "./components/ProductCard";

const API_BASE = "https://dummyjson.com";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE}/products/categories`);
        const data = await res.json();

        const normalized = data.map((item) =>
          typeof item === "string" ? item : item.slug
        );
        setCategories(normalized);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        let url =
          selectedCategory === "all"
            ? `${API_BASE}/products?limit=100`
            : `${API_BASE}/products/category/${selectedCategory}`;

        const res = await fetch(url);
        const data = await res.json();

        setProducts(data.products || []);
      } catch {
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (minPrice !== "") {
      result = result.filter((item) => item.price >= Number(minPrice));
    }

    if (maxPrice !== "") {
      result = result.filter((item) => item.price <= Number(maxPrice));
    }

    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, minPrice, maxPrice, sortOrder]);

  return (
    <div className="app-container">
      <h1 className="title">Product Listing with Filters</h1>

      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {loading && <p className="status">Loading products...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <>
          <p className="results-count">
            Showing {filteredProducts.length} product(s)
          </p>

          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="status">No products found.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;