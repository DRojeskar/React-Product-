
export default function ProductCard({ product, onClick }) {
  return (
    <div className="card" onClick={onClick} style={{ cursor: "pointer" }}>
      {product.image && <img src={`http://localhost:5000${product.image}`} alt={product.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />}
      <div className="content">
        <h3>{product.name}</h3>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ₹{product.price}</p>
        <small><strong>Created:</strong> {new Date(product.createdAt).toLocaleString()}</small>
      </div>
    </div>
  );
}
