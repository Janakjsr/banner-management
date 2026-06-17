import express from 'express';
import {
  createBannerRecord,
  deleteBannerRecord,
  getBannerDetails,
  listActiveBanners,
  listAllBanners,
  updateBannerRecord
} from '../controllers/bannerController.js';
import { uploadBannerImage } from '../middlewares/upload.js';
import {
  bannerIdRules,
  createBannerRules,
  handleValidation,
  updateBannerRules,
  validateBannerImage
} from '../validators/bannerValidator.js';

const router = express.Router();

router.get('/active', listActiveBanners);
router.get('/', listAllBanners);
router.get('/:id', bannerIdRules, handleValidation, getBannerDetails);
router.post('/', uploadBannerImage, createBannerRules, handleValidation, validateBannerImage, createBannerRecord);
router.put('/:id', uploadBannerImage, bannerIdRules, updateBannerRules, handleValidation, validateBannerImage, updateBannerRecord);
router.delete('/:id', bannerIdRules, handleValidation, deleteBannerRecord);

export default router;
