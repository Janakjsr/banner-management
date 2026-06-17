import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BannerForm from '../components/BannerForm.jsx';
import { fetchBanner, updateBanner } from '../services/api.js';

export default function BannerEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [banner, setBanner] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBanner(id)
      .then((item) => {
        setBanner(item);
        setStatus('ready');
      })
      .catch((requestError) => {
        setError(requestError.response?.data?.message || 'Unable to load banner.');
        setStatus('error');
      });
  }, [id]);

  async function handleSubmit(form) {
    setStatus('saving');
    setError('');
    try {
      await updateBanner(id, form);
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to update banner.');
      setStatus('ready');
    }
  }

  return (
    <main>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Update</p>
          <h2>Edit Banner</h2>
        </div>
      </div>
      {status === 'loading' ? <p className="notice">Loading banner...</p> : null}
      {error ? <p className="notice error">{error}</p> : null}
      {banner ? (
        <BannerForm
          initialValues={banner}
          submitLabel="Update Banner"
          onSubmit={handleSubmit}
          isSubmitting={status === 'saving'}
        />
      ) : null}
    </main>
  );
}
