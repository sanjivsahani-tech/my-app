import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const STORAGE_KEY = "products";

const activityFeed = [
  {
    id: 1,
    title: "Inventory check completed",
    meta: "All stock levels are synced.",
  },
  {
    id: 2,
    title: "Supplier shipment updated",
    meta: "Accessories restock scheduled.",
  },
  {
    id: 3,
    title: "Weekly sales summary ready",
    meta: "Review your top movers.",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [lastUpdated, setLastUpdated] = useState("");

  const loadProducts = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      setProducts(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      setProducts([]);
    }
    setLastUpdated(new Date().toLocaleString());
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter(
      (item) => (item.status ?? "Active") === "Active"
    ).length;
    const lowStock = products.filter((item) => {
      const stock = Number(item.stock) || 0;
      return stock > 0 && stock < 10;
    }).length;
    const outOfStock = products.filter(
      (item) => (Number(item.stock) || 0) === 0
    ).length;
    const inventoryValue = products.reduce((sum, item) => {
      const price = Number(item.price) || 0;
      const stock = Number(item.stock) || 0;
      return sum + price * stock;
    }, 0);

    return { total, active, lowStock, outOfStock, inventoryValue };
  }, [products]);

  const inventoryHealth = useMemo(() => {
    const total = products.length || 1;
    const healthy = products.filter((item) => (Number(item.stock) || 0) >= 10)
      .length;
    const low = products.filter((item) => {
      const stock = Number(item.stock) || 0;
      return stock > 0 && stock < 10;
    }).length;
    const out = products.filter((item) => (Number(item.stock) || 0) === 0).length;

    const toPercent = (value) => Math.round((value / total) * 100);

    return {
      healthy,
      low,
      out,
      healthyPct: toPercent(healthy),
      lowPct: toPercent(low),
      outPct: toPercent(out),
    };
  }, [products]);

  const topCategories = useMemo(() => {
    const counts = products.reduce((acc, item) => {
      const key = item.category || "Uncategorized";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [products]);

  const lowStockItems = useMemo(() => {
    return products
      .filter((item) => {
        const stock = Number(item.stock) || 0;
        return stock > 0 && stock < 10;
      })
      .slice(0, 5);
  }, [products]);

  const currency = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }),
    []
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-subtitle">
            Inventory overview and quick insights for your store.
          </p>
          {lastUpdated && (
            <p className="dashboard-updated">Last updated: {lastUpdated}</p>
          )}
        </div>
        <div className="dashboard-actions">
          <button className="dash-btn" type="button" onClick={loadProducts}>
            Refresh
          </button>
          <button
            className="dash-btn primary"
            type="button"
            onClick={() => navigate("/product")}
          >
            Manage Products
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">Total Products</p>
          <p className="stat-value">{stats.total}</p>
          <p className="stat-meta">Catalog size</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Active Items</p>
          <p className="stat-value">{stats.active}</p>
          <p className="stat-meta">Ready for sale</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Low Stock</p>
          <p className="stat-value">{stats.lowStock}</p>
          <p className="stat-meta">Needs reorder</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">Inventory Value</p>
          <p className="stat-value">{currency.format(stats.inventoryValue)}</p>
          <p className="stat-meta">Based on stock on hand</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Inventory Health</h2>
              <p>How balanced your stock levels are right now.</p>
            </div>
            <span className="pill">Out of stock: {stats.outOfStock}</span>
          </div>

          <div className="health-bar">
            <span
              className="health-seg good"
              style={{ width: `${inventoryHealth.healthyPct}%` }}
            />
            <span
              className="health-seg warn"
              style={{ width: `${inventoryHealth.lowPct}%` }}
            />
            <span
              className="health-seg bad"
              style={{ width: `${inventoryHealth.outPct}%` }}
            />
          </div>

          <div className="health-legend">
            <div>
              <span className="dot good" />
              Healthy stock ({inventoryHealth.healthy})
            </div>
            <div>
              <span className="dot warn" />
              Low stock ({inventoryHealth.low})
            </div>
            <div>
              <span className="dot bad" />
              Out of stock ({inventoryHealth.out})
            </div>
          </div>

          {products.length === 0 && (
            <div className="panel-empty">
              <p>No products found. Add products to unlock analytics.</p>
              <button
                className="dash-btn primary"
                type="button"
                onClick={() => navigate("/product")}
              >
                Add your first product
              </button>
            </div>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Top Categories</h2>
              <p>Where most of your catalog lives.</p>
            </div>
          </div>
          {topCategories.length === 0 ? (
            <p className="panel-empty">No categories yet.</p>
          ) : (
            <div className="category-list">
              {topCategories.map(([name, count]) => (
                <div className="category-item" key={name}>
                  <span>{name}</span>
                  <span className="pill">{count} items</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Low Stock Items</h2>
              <p>Products that need attention.</p>
            </div>
          </div>
          {lowStockItems.length === 0 ? (
            <p className="panel-empty">No low stock items right now.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Stock</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {lowStockItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="product-name">{item.name}</div>
                        <div className="product-sku">SKU: {item.sku}</div>
                      </td>
                      <td>{Number(item.stock) || 0}</td>
                      <td>
                        <span className="badge warn">Reorder</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>Recent Activity</h2>
              <p>Operational notes for your team.</p>
            </div>
          </div>
          <div className="activity-list">
            {activityFeed.map((item) => (
              <div className="activity-item" key={item.id}>
                <div>
                  <p className="activity-title">{item.title}</p>
                  <p className="activity-meta">{item.meta}</p>
                </div>
                <span className="pill">Update</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
