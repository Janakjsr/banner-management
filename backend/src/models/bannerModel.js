import { query } from '../config/db.js';

const SELECT_COLUMNS = `
  id,
  title,
  description,
  image_url,
  link_url,
  status,
  display_order,
  created_at,
  updated_at
`;

export async function findActiveBanners() {
  const result = await query(
    `SELECT ${SELECT_COLUMNS}
     FROM banners
     WHERE status = 'active'
     ORDER BY display_order ASC, created_at DESC`
  );
  return result.rows;
}

export async function findAllBanners() {
  const result = await query(
    `SELECT ${SELECT_COLUMNS}
     FROM banners
     ORDER BY display_order ASC, created_at DESC`
  );
  return result.rows;
}

export async function findBannerById(id) {
  const result = await query(`SELECT ${SELECT_COLUMNS} FROM banners WHERE id = $1`, [id]);
  return result.rows[0] || null;
}

export async function createBanner(data) {
  const result = await query(
    `INSERT INTO banners (title, description, image_url, link_url, status, display_order)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${SELECT_COLUMNS}`,
    [data.title, data.description, data.image_url, data.link_url, data.status, data.display_order]
  );
  return result.rows[0];
}

export async function updateBanner(id, data) {
  const result = await query(
    `UPDATE banners
     SET title = $1,
         description = $2,
         image_url = $3,
         link_url = $4,
         status = $5,
         display_order = $6,
         updated_at = NOW()
     WHERE id = $7
     RETURNING ${SELECT_COLUMNS}`,
    [data.title, data.description, data.image_url, data.link_url, data.status, data.display_order, id]
  );
  return result.rows[0] || null;
}

export async function deleteBanner(id) {
  const result = await query(`DELETE FROM banners WHERE id = $1 RETURNING id`, [id]);
  return result.rowCount > 0;
}
