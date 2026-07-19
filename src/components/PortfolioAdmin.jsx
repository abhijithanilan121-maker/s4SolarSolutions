import React, { useState } from 'react';
import { getWhatsappLink } from '../data';
import { usePortfolioItems } from '../utils/portfolioStorage';

const emptyForm = {
  title: '',
  category: 'Residential',
  location: '',
  capacity: '',
  year: '',
  description: '',
  highlight: '',
  image: ''
};

function PortfolioAdmin() {
  const [items, setItems] = usePortfolioItems();
  const [form, setForm] = useState(emptyForm);
  const [imageLoading, setImageLoading] = useState(false);
  const [notice, setNotice] = useState('');

  const handleImage = (file) => {
    if (!file) return;
    setImageLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      setForm((current) => ({ ...current, image: String(reader.result || '') }));
      setImageLoading(false);
    };
    reader.onerror = () => setImageLoading(false);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    const entry = {
      id: `p-${Date.now()}`,
      ...form,
      image:
        form.image ||
        'https://images.unsplash.com/photo-1497440001374-fd6c5b0c6c0b?auto=format&fit=crop&w=1200&q=80'
    };
    setItems((current) => [entry, ...current]);
    setForm(emptyForm);
    setNotice('Portfolio item added.');
  };

  const removeItem = (id) => {
    setItems((current) => current.filter((item) => item.id !== id));
    setNotice('Portfolio item removed.');
  };

  return (
    <section className="admin-card">
      <div className="admin-header">
        <div>
          <span className="eyebrow">Admin Panel</span>
          <h3>Portfolio manager</h3>
        </div>
      </div>

      <form className="portfolio-form" onSubmit={submit}>
        <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Project title" />
        <div className="form-grid">
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Institutional</option>
            <option>Industrial</option>
            <option>Utility</option>
          </select>
          <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" />
          <input required value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} placeholder="Capacity" />
          <input required value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="Year" />
        </div>
        <textarea required rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Project description" />
        <input value={form.highlight} onChange={(e) => setForm({ ...form, highlight: e.target.value })} placeholder="Highlight text" />
        <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL or leave blank for upload" />
        <label className="file-input">
          <span>{imageLoading ? 'Processing image...' : 'Upload image file'}</span>
          <input type="file" accept="image/*" onChange={(e) => handleImage(e.target.files?.[0])} />
        </label>
        <button className="primary-button" type="submit">
          Add portfolio item
        </button>
      </form>

      <div className="admin-list">
        {items.map((item) => (
          <article className="admin-item" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div>
              <strong>{item.title}</strong>
              <p>{item.category} · {item.location} · {item.capacity}</p>
              <button className="text-button" type="button" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      {notice ? <p className="notice">{notice}</p> : null}
      <a className="text-button" href={getWhatsappLink('Hi S4 Solar Solutions, I would like to discuss portfolio and project uploads.')} target="_blank" rel="noreferrer">
        Open WhatsApp support
      </a>
    </section>
  );
}

export default PortfolioAdmin;
