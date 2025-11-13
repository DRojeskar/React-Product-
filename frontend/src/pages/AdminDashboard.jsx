import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api/client";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: "", category: "", price: "", description: "", image: null });

  const load = async () => {
    const data = await getProducts({ page: 1, limit: 50 });
    setProducts(data.products || []);
  };

  useEffect(() => { load(); }, []);

  const onFile = (e) => setForm({ ...form, image: e.target.files[0] });

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("category", form.category);
    fd.append("price", form.price);
    fd.append("description", form.description);
    if (form.image) fd.append("image", form.image);

    if (editId) {
      await updateProduct(editId, fd);
    } else {
      await createProduct(fd);
    }
    setForm({ name: "", category: "", price: "", description: "", image: null });
    setEditId(null);
    await load();
  };

  const onEdit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, category: p.category, price: p.price, description: p.description, image: null });
  };

  const onDelete = async (id) => {
    await deleteProduct(id);
    await load();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin dashboard</h2>

      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 480, marginBottom: 20 }}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input type="file" accept="image/*" onChange={onFile} />
        <button type="submit">{editId ? "Update" : "Create"}</button>
      </form>

      <h3>Products</h3>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Name</th><th>Category</th><th>Price</th><th>Created</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>₹{p.price}</td>
              <td>{new Date(p.createdAt).toLocaleString()}</td>
              <td>
                <button onClick={() => onEdit(p)}>Edit</button>
                <button onClick={() => onDelete(p._id)} style={{ marginLeft: 8 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
