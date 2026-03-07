import React, { useEffect, useMemo, useState } from "react";
import "./Catogery.css";

const STORAGE_KEY = "categories";

const seedCategories = [
  {
    id: "c-2001",
    name: "Accessories",
    description: "Keyboards, mice, and other add-ons.",
    status: "Active",
  },
  {
    id: "c-2002",
    name: "Audio",
    description: "Speakers, headsets, and microphones.",
    status: "Active",
  },
  {
    id: "c-2003",
    name: "Peripherals",
    description: "Hubs, adapters, and connectivity tools.",
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  description: "",
  status: "Active",
};

const createId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const safeLower = (value) => (value ?? "").toString().toLowerCase();

const Catogery = () => {
  const [categories, setCategories] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (error) {
      // Ignore storage errors.
    }
    return seedCategories;
  });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    } catch (error) {
      // Ignore storage errors.
    }
  }, [categories]);

  const filteredCategories = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    let data = [...categories];

    if (term) {
      data = data.filter(
        (item) =>
          safeLower(item.name).includes(term) ||
          safeLower(item.description).includes(term)
      );
    }

    const [field, direction] = sortBy.split("-");
    const multiplier = direction === "asc" ? 1 : -1;
    data.sort((a, b) =>
      safeLower(a[field]).localeCompare(safeLower(b[field])) * multiplier
    );

    return data;
  }, [categories, searchTerm, sortBy]);

  const validateForm = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Category name is required.";
    }
    if (!form.description.trim()) {
      nextErrors.description = "Description is required.";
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
      description: form.description.trim(),
      status: form.status,
    };

    if (editingId) {
      setCategories((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...payload } : item))
      );
    } else {
      setCategories((prev) => [payload, ...prev]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name ?? "",
      description: item.description ?? "",
      status: item.status ?? "Active",
    });
    setErrors({});
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this category?");
    if (!confirmed) return;
    setCategories((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  const handleClearAll = () => {
    const confirmed = window.confirm("Clear all categories?");
    if (!confirmed) return;
    setCategories([]);
    resetForm();
  };

  const handleRestoreSample = () => {
    setCategories(seedCategories);
    resetForm();
  };

  return (
    <div className="category-page">
      <div className="category-header">
        <div>
          <h1 className="category-title">Category Management</h1>
          <p className="category-subtitle">
            Organize products with clear, reusable categories.
          </p>
        </div>
        <div className="category-toolbar">
          <input
            className="input"
            type="search"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <select
            className="input"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="status-asc">Status (A-Z)</option>
            <option value="status-desc">Status (Z-A)</option>
          </select>
          <button className="btn btn-outline" type="button" onClick={handleRestoreSample}>
            Load Sample
          </button>
          <button className="btn btn-ghost" type="button" onClick={handleClearAll}>
            Clear All
          </button>
        </div>
      </div>

      <div className="category-grid">
        <section className="category-card">
          <h2 className="card-title">
            {editingId ? "Edit Category" : "Add New Category"}
          </h2>
          <form onSubmit={handleSubmit} className="form-grid">
            <div className="field">
              <label htmlFor="name">Category Name</label>
              <input
                id="name"
                name="name"
                className="input"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Wearables"
              />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                className="input textarea"
                rows="3"
                value={form.description}
                onChange={handleChange}
                placeholder="Short summary of the category"
              />
              {errors.description && <p className="error">{errors.description}</p>}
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
                {editingId ? "Update Category" : "Add Category"}
              </button>
              <button className="btn btn-ghost" type="button" onClick={resetForm}>
                {editingId ? "Cancel" : "Reset"}
              </button>
            </div>
          </form>
        </section>

        <section className="category-card">
          <div className="list-header">
            <div>
              <h2 className="card-title">Category List</h2>
              <p className="list-meta">
                Showing {filteredCategories.length} of {categories.length} categories
              </p>
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="empty-state">
              <p>No categories found. Add a category to get started.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((item) => (
                    <tr key={item.id}>
                      <td className="category-name">{item.name}</td>
                      <td className="category-desc">{item.description}</td>
                      <td>
                        <span
                          className={`badge ${
                            item.status === "Active" ? "success" : "neutral"
                          }`}
                        >
                          {item.status}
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

export default Catogery;
