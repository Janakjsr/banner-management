import { useEffect, useState } from 'react';
import BannerGallery from './components/BannerGallery.jsx';
import { fetchActiveBanners } from './services/api.js';

export default function App() {
  const [banners, setBanners] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    fetchActiveBanners()
      .then((items) => {
        if (mounted) {
          setBanners(items);
          setStatus('ready');
        }
      })
      .catch((requestError) => {
        if (mounted) {
          setError(requestError.response?.data?.message || 'Unable to load banners.');
          setStatus('error');
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main>
      <header className="site-header">
        <div>
          <p>Public Website</p>
          <h1>Current Campaigns</h1>
        </div>
      </header>

      {status === 'loading' ? <p className="notice">Loading banners...</p> : null}
      {status === 'error' ? <p className="notice error">{error}</p> : null}
      {status === 'ready' ? <BannerGallery banners={banners} /> : null}
    </main>
  );
}
