import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Admin Panel</p>
          <h1>Banners</h1>
        </div>
        <nav>
          <NavLink to="/" end>Listing</NavLink>
          <NavLink to="/banners/new">Add Banner</NavLink>
        </nav>
      </aside>
      <section className="content">
        <Outlet />
      </section>
    </div>
  );
}
