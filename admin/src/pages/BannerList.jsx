import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteBanner, fetchBanners, getImageUrl, updateBanner } from '../services/api.js';

export default function BannerList() {
  const [banners, setBanners] = useState([]);
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  async function loadBanners() {
    setStatus('loading');
    try {
      setBanners(await fetchBanners());
      setStatus('ready');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load banners.');
      setStatus('error');
    }
  }

  useEffect(() => {
    loadBanners();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm('Delete this banner?');
    if (!confirmed) {
      return;
    }
    await deleteBanner(id);
    await loadBanners();
  }

  async function handleStatusChange(banner) {
    await updateBanner(banner.id, {
      ...banner,
      status: banner.status === 'active' ? 'inactive' : 'active'
    });
    await loadBanners();
  }

  async function handleOrderChange(banner, displayOrder) {
    await updateBanner(banner.id, {
      ...banner,
      display_order: Number(displayOrder)
    });
    await loadBanners();
  }

  return (
    <main>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Management</p>
          <h2>Banner Listing</h2>
        </div>
        <Link className="button" to="/banners/new">Add Banner</Link>
      </div>

      {status === 'loading' ? <p className="notice">Loading banners...</p> : null}
      {status === 'error' ? <p className="notice error">{message}</p> : null}

      {status === 'ready' ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Status</th>
                <th>Display Order</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {banners.map((banner) => (
                <tr key={banner.id}>
                  <td><img className="thumb" src={getImageUrl(banner.image_url)} alt={banner.title} /></td>
                  <td>
                    <strong>{banner.title}</strong>
                    <span>{banner.description}</span>
                  </td>
                  <td>
                    <button className={`status ${banner.status}`} onClick={() => handleStatusChange(banner)}>
                      {banner.status}
                    </button>
                  </td>
                  <td>
                    <input
                      className="order-input"
                      type="number"
                      min="0"
                      defaultValue={banner.display_order}
                      onBlur={(event) => handleOrderChange(banner, event.target.value)}
                    />
                  </td>
                  <td>{new Date(banner.updated_at).toLocaleString()}</td>
                  <td className="row-actions">
                    <Link to={`/banners/${banner.id}/edit`}>Edit</Link>
                    <button onClick={() => handleDelete(banner.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {!banners.length ? (
                <tr>
                  <td colSpan="6" className="empty-table">No banners have been created.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      ) : null}
    </main>
  );
}
