import {
  createBanner,
  deleteBanner,
  findActiveBanners,
  findAllBanners,
  findBannerById,
  updateBanner
} from '../models/bannerModel.js';

function normalizeBannerPayload(body, existingBanner = null, uploadedFile = null) {
  const imageUrl = uploadedFile ? `/uploads/${uploadedFile.filename}` : body.image_url || existingBanner?.image_url;

  return {
    title: body.title?.trim(),
    description: body.description?.trim() || '',
    image_url: imageUrl,
    link_url: body.link_url?.trim() || '',
    status: body.status || existingBanner?.status || 'active',
    display_order: Number(body.display_order ?? existingBanner?.display_order ?? 0)
  };
}

export async function getActiveBanners() {
  return findActiveBanners();
}

export async function getAllBanners() {
  return findAllBanners();
}

export async function getBanner(id) {
  const banner = await findBannerById(id);
  if (!banner) {
    const error = new Error('Banner not found');
    error.statusCode = 404;
    throw error;
  }
  return banner;
}

export async function addBanner(body, uploadedFile) {
  return createBanner(normalizeBannerPayload(body, null, uploadedFile));
}

export async function editBanner(id, body, uploadedFile) {
  const existingBanner = await getBanner(id);
  const updatedBanner = await updateBanner(id, normalizeBannerPayload(body, existingBanner, uploadedFile));
  if (!updatedBanner) {
    const error = new Error('Banner not found');
    error.statusCode = 404;
    throw error;
  }
  return updatedBanner;
}

export async function removeBanner(id) {
  const deleted = await deleteBanner(id);
  if (!deleted) {
    const error = new Error('Banner not found');
    error.statusCode = 404;
    throw error;
  }
}
