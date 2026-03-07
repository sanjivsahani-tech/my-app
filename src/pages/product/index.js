import React, { useEffect, useMemo, useState } from "react";
import "./Product.css";

const STORAGE_KEY = "products";

const seedProducts = [
  {
    id: "p-1001",
    name: "Wireless Mouse",
    sku: "WM-112",
    category: "Accessories",
    price: 24.99,
    stock: 120,
    status: "Active",
  },
  {
    id: "p-1002",
    name: "Mechanical Keyboard",
    sku: "MK-305",
    category: "Accessories",
    price: 79.5,
    stock: 48,
    status: "Active",
  },
  {
    id: "p-1003",
    name: "USB-C Hub",
    sku: "UH-220",
    category: "Peripherals",
    price: 39.0,
    stock: 6,
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  sku: "",
  category: "",
  price: "",
  stock: "",
  status: "Active",
};

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const safeLower = (value) => (value ?? "").toString().toLowerCase();

const Product = () => {
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (error) {
      // Ignore storage errors and fall back to seed data.
    }
    return seedProducts;
  });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      // Ignore storage errors.
    }
  }, [products]);

  const currency = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }),
    []
  );

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    let data = [...products];

    if (term) {
      data = data.filter((item) => {
        return (
          safeLower(item.name).includes(term) ||
          safeLower(item.category).includes(term) ||
          safeLower(item.sku).includes(term)
        );
      });
    }

    const [field, direction] = sortBy.split("-");
    const multiplier = direction === "asc" ? 1 : -1;
    data.sort((a, b) => {
      if (field === "price" || field === "stock") {
        return (Number(a[field]) - Number(b[field])) * multiplier;
      }
      return safeLower(a[field]).localeCompare(safeLower(b[field])) * multiplier;
    });

    return data;
  }, [products, searchTerm, sortBy]);

  const validateForm = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Product name is required.";
    }
    if (!form.sku.trim()) {
      nextErrors.sku = "SKU is required.";
    }
    if (!form.category.trim()) {
      nextErrors.category = "Category is required.";
    }
    if (!form.price || Number(form.price) <= 0) {
      nextErrors.price = "Price must be greater than 0.";
    }
    if (form.stock === "" || Number(form.stock) < 0) {
      nextErrors.stock = "Stock cannot be negative.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const payload = {
      id: editingId ?? createId(),
      name: form.name.trim(),
      sku: form.sku.trim().toUpperCase(),
      category: form.category.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      status: form.status,
    };

    if (editingId) {
      setProducts((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...payload } : item))
      );
    } else {
      setProducts((prev) => [{ ...payload }, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name ?? "",
      sku: item.sku ?? "",
      category: item.category ?? "",
      price: item.price ?? "",
      stock: item.stock ?? "",
      status: item.status ?? "Active",
    });
    setErrors({});
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this product?");
    if (!confirmed) return;
    setProducts((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  const handleClearAll = () => {
    const confirmed = window.confirm("Clear all products?");
    if (!confirmed) return;
    setProducts([]);
    resetForm();
  };

  const handleRestoreSample = () => {
    setProducts(seedProducts);
    resetForm();
  };

  const stockTone = (stockValue) => {
    if (stockValue === 0) return "danger";
    if (stockValue < 10) return "warning";
    return "success";
  };

  return (
    <div className="product-page">
      <div className="product-header">
        <div>
          <h1 className="product-title">Product Management</h1>
          <p className="product-subtitle">
            Create, edit, and track inventory items from one place.
          </p>
        </div>
      </div>

      <div className="product-grid">
        <section className="product-card">
          <h2 className="card-title">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="field">
              <label htmlFor="name">Product Name</label>
              <input
                id="name"
                name="name"
                className="input"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Noise Cancelling Headphones"
              />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div className="field">
              <label htmlFor="sku">SKU</label>
              <input
                id="sku"
                name="sku"
                className="input"
                type="text"
                value={form.sku}
                onChange={handleChange}
                placeholder="e.g. NC-440"
              />
              {errors.sku && <p className="error">{errors.sku}</p>}
            </div>

            <div className="field">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                name="category"
                className="input"
                type="text"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Audio"
              />
              {errors.category && <p className="error">{errors.category}</p>}
            </div>

            <div className="field split">
              <div>
                <label htmlFor="price">Price</label>
                <input
                  id="price"
                  name="price"
                  className="input"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="0.00"
                />
                {errors.price && <p className="error">{errors.price}</p>}
              </div>

              <div>
                <label htmlFor="stock">Stock</label>
                <input
                  id="stock"
                  name="stock"
                  className="input"
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="0"
                />
                {errors.stock && <p className="error">{errors.stock}</p>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                className="input"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" type="submit">
                {editingId ? "Update Product" : "Add Product"}
              </button>
              <button className="btn btn-ghost" type="button" onClick={resetForm}>
                {editingId ? "Cancel" : "Reset"}
              </button>
            </div>
          </form>
        </section>

        <section className="product-card">
          <div className="list-header">
            <div>
              <h2 className="card-title">Product List</h2>
              <p className="list-meta">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p>No products found. Add a product to get started.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="product-name">{item.name}</div>
                        <div className="product-sku">SKU: {item.sku}</div>
                      </td>
                      <td>{item.category}</td>
                      <td>{currency.format(Number(item.price) || 0)}</td>
                      <td>
                        <span className={`badge ${stockTone(Number(item.stock) || 0)}`}>
                          {Number(item.stock) || 0} in stock
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            item.status === "Active" ? "success" : "neutral"
                          }`}
                        >
                          {item.status ?? "Active"}
                        </span>
                      </td>
                      <td>
                        <div className="actions">
                          <button
                            className="btn btn-outline btn-sm"
                            type="button"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            type="button"
                            onClick={() => handleDelete(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Product;
