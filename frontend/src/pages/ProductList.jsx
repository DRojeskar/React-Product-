
import { useEffect, useState } from "react";
import { getProducts } from "../api/client";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    const data = await getProducts({ search, category, minPrice, maxPrice, page, limit: 8 });
    setProducts(data.products || []);
    setPages(data.pages || 1);
    setTotal(data.total || 0);
  };

  useEffect(() => { fetchData(); }, [search, category, minPrice, maxPrice, page]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 12 }}>
        <input placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} />
        <input placeholder="Min price" type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
        <input placeholder="Max price" type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        <button onClick={() => { setSearch(""); setCategory(""); setMinPrice(""); setMaxPrice(""); setPage(1); }}>Clear</button>
      </div>

      <p><strong>Total:</strong> {total}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {products.map(p => (
          <ProductCard key={p._id} product={p} onClick={() => navigate(`/products/${p._id}`)} />
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>
    </div>
  );
}
