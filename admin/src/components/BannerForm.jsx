import { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  description: '',
  link_url: '',
  status: 'active',
  display_order: 0,
  image: null,
  image_url: ''
};

export default function BannerForm({ initialValues, submitLabel, onSubmit, isSubmitting }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || '',
        description: initialValues.description || '',
        link_url: initialValues.link_url || '',
        status: initialValues.status || 'active',
        display_order: initialValues.display_order ?? 0,
        image: null,
        image_url: initialValues.image_url || ''
      });
    }
  }, [initialValues]);

  function updateField(event) {
    const { name, value, files } = event.target;
    setForm((current) => ({
      ...current,
      [name]: files ? files[0] : value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="banner-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input name="title" value={form.title} onChange={updateField} required maxLength="150" />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={updateField} maxLength="500" rows="4" />
      </label>

      <label>
        Link URL
        <input name="link_url" value={form.link_url} onChange={updateField} placeholder="https://example.com" />
      </label>

      <div className="form-row">
        <label>
          Status
          <select name="status" value={form.status} onChange={updateField}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>

        <label>
          Display Order
          <input name="display_order" type="number" min="0" value={form.display_order} onChange={updateField} required />
        </label>
      </div>

      <label>
        Banner Image
        <input name="image" type="file" accept="image/*" onChange={updateField} required={!form.image_url} />
      </label>

      <div className="actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
