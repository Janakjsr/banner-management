import { getImageUrl } from '../services/api.js';

export default function BannerGallery({ banners }) {
  if (!banners.length) {
    return (
      <section className="empty-state">
        <h2>No active banners</h2>
        <p>Published banners from the admin panel will appear here after refresh.</p>
      </section>
    );
  }

  return (
    <section className="banner-grid" aria-label="Active banners">
      {banners.map((banner) => {
        const content = (
          <article className="banner-card">
            <img src={getImageUrl(banner.image_url)} alt={banner.title} />
            <div className="banner-copy">
              <span>Order {banner.display_order}</span>
              <h2>{banner.title}</h2>
              {banner.description ? <p>{banner.description}</p> : null}
            </div>
          </article>
        );

        return banner.link_url ? (
          <a key={banner.id} href={banner.link_url} className="banner-link">
            {content}
          </a>
        ) : (
          <div key={banner.id}>{content}</div>
        );
      })}
    </section>
  );
}
