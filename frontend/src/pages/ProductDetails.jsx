
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/client";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => { (async () => setProduct(await getProduct(id)))(); }, [id]);

  if (!product) return <div style={{ padding: 20 }}>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{product.name}</h2>
      {product.image && <img src={`http://localhost:5000${product.image}`} alt={product.name} style={{ maxWidth: 480 }} />}
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Created:</strong> {new Date(product.createdAt).toLocaleString()}</p>
    </div>
  );
}
