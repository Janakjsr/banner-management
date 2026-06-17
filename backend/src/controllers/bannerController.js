import {
  addBanner,
  editBanner,
  getActiveBanners,
  getAllBanners,
  getBanner,
  removeBanner
} from '../services/bannerService.js';

function handleServiceError(error, res, next) {
  if (error.statusCode) {
    res.status(error.statusCode);
  }
  next(error);
}

export async function listActiveBanners(req, res, next) {
  try {
    res.json(await getActiveBanners());
  } catch (error) {
    handleServiceError(error, res, next);
  }
}

export async function listAllBanners(req, res, next) {
  try {
    res.json(await getAllBanners());
  } catch (error) {
    handleServiceError(error, res, next);
  }
}

export async function getBannerDetails(req, res, next) {
  try {
    res.json(await getBanner(req.params.id));
  } catch (error) {
    handleServiceError(error, res, next);
  }
}

export async function createBannerRecord(req, res, next) {
  try {
    const banner = await addBanner(req.body, req.file);
    res.status(201).json(banner);
  } catch (error) {
    handleServiceError(error, res, next);
  }
}

export async function updateBannerRecord(req, res, next) {
  try {
    res.json(await editBanner(req.params.id, req.body, req.file));
  } catch (error) {
    handleServiceError(error, res, next);
  }
}

export async function deleteBannerRecord(req, res, next) {
  try {
    await removeBanner(req.params.id);
    res.status(204).send();
  } catch (error) {
    handleServiceError(error, res, next);
  }
}
