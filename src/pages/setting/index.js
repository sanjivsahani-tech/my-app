import React, { useEffect, useState } from "react";
import "./Setting.css";

const STORAGE_KEY = "appSettings";

const defaultSettings = {
  fullName: "Aman Sharma",
  email: "aman@example.com",
  storeName: "My Storefront",
  currency: "USD",
  dateFormat: "DD/MM/YYYY",
  lowStockThreshold: 10,
  emailAlerts: true,
  smsAlerts: false,
  weeklySummary: true,
  twoFactor: false,
  autoLogout: true,
};

const Setting = () => {
  const [settings, setSettings] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultSettings, ...JSON.parse(raw) };
      }
    } catch (error) {
      // Ignore storage errors.
    }
    return defaultSettings;
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggle = (event) => {
    const { name, checked } = event.target;
    setSettings((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setStatus("Settings saved.");
    } catch (error) {
      setStatus("Could not save settings.");
    }
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    setStatus("Reset to defaults.");
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1 className="settings-title">Settings</h1>
          <p className="settings-subtitle">
            Manage your store preferences and account options.
          </p>
        </div>
        <div className="settings-actions">
          <button className="btn btn-outline" type="button" onClick={handleReset}>
            Reset
          </button>
          <button className="btn btn-primary" type="submit" form="settings-form">
            Save Changes
          </button>
        </div>
      </div>

      {status && <div className="settings-status">{status}</div>}

      <form className="settings-grid" id="settings-form" onSubmit={handleSave}>
        <section className="settings-card">
          <h2>Profile</h2>
          <p className="card-subtitle">Update your account details.</p>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                className="input"
                value={settings.fullName}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                className="input"
                type="email"
                value={settings.email}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="storeName">Store Name</label>
              <input
                id="storeName"
                name="storeName"
                className="input"
                value={settings.storeName}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <h2>Preferences</h2>
          <p className="card-subtitle">Control operational defaults.</p>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="currency">Currency</label>
              <select
                id="currency"
                name="currency"
                className="input"
                value={settings.currency}
                onChange={handleChange}
              >
                <option value="USD">USD - US Dollar</option>
                <option value="INR">INR - Indian Rupee</option>
                <option value="EUR">EUR - Euro</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="dateFormat">Date Format</label>
              <select
                id="dateFormat"
                name="dateFormat"
                className="input"
                value={settings.dateFormat}
                onChange={handleChange}
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="lowStockThreshold">Low Stock Threshold</label>
              <input
                id="lowStockThreshold"
                name="lowStockThreshold"
                className="input"
                type="number"
                min="1"
                value={settings.lowStockThreshold}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <h2>Notifications</h2>
          <p className="card-subtitle">Choose when to be notified.</p>
          <div className="toggle-list">
            <label className="toggle">
              <input
                type="checkbox"
                name="emailAlerts"
                checked={settings.emailAlerts}
                onChange={handleToggle}
              />
              <span>Email alerts for low stock</span>
            </label>
            <label className="toggle">
              <input
                type="checkbox"
                name="smsAlerts"
                checked={settings.smsAlerts}
                onChange={handleToggle}
              />
              <span>SMS alerts for critical updates</span>
            </label>
            <label className="toggle">
              <input
                type="checkbox"
                name="weeklySummary"
                checked={settings.weeklySummary}
                onChange={handleToggle}
              />
              <span>Weekly performance summary</span>
            </label>
          </div>
        </section>

        <section className="settings-card">
          <h2>Security</h2>
          <p className="card-subtitle">Strengthen account security.</p>
          <div className="toggle-list">
            <label className="toggle">
              <input
                type="checkbox"
                name="twoFactor"
                checked={settings.twoFactor}
                onChange={handleToggle}
              />
              <span>Enable two-factor authentication</span>
            </label>
            <label className="toggle">
              <input
                type="checkbox"
                name="autoLogout"
                checked={settings.autoLogout}
                onChange={handleToggle}
              />
              <span>Auto logout after inactivity</span>
            </label>
          </div>
        </section>
      </form>
    </div>
  );
};

export default Setting;
