import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BannerForm from '../components/BannerForm.jsx';
import { createBanner } from '../services/api.js';

export default function BannerCreate() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(form) {
    setIsSubmitting(true);
    setError('');
    try {
      await createBanner(form);
      navigate('/');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to create banner.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Create</p>
          <h2>Add Banner</h2>
        </div>
      </div>
      {error ? <p className="notice error">{error}</p> : null}
      <BannerForm submitLabel="Create Banner" onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </main>
  );
}
