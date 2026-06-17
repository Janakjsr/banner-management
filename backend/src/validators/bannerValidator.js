import { body, param, validationResult } from 'express-validator';

const statusValues = ['active', 'inactive'];

export const bannerIdRules = [
  param('id').isInt({ min: 1 }).withMessage('Banner id must be a positive integer')
];

export const createBannerRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }).withMessage('Title must be 150 characters or fewer'),
  body('description').optional({ values: 'falsy' }).trim().isLength({ max: 500 }).withMessage('Description must be 500 characters or fewer'),
  body('link_url').optional({ values: 'falsy' }).trim().isURL({ require_protocol: true }).withMessage('Link URL must include http:// or https://'),
  body('status').optional().isIn(statusValues).withMessage('Status must be active or inactive'),
  body('display_order').optional().isInt({ min: 0 }).withMessage('Display order must be a non-negative integer')
];

export const updateBannerRules = createBannerRules;

export function validateBannerImage(req, res, next) {
  if (req.method === 'POST' && !req.file && !req.body.image_url) {
    res.status(400);
    next(new Error('Banner image is required'));
    return;
  }
  next();
}

export function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg
      }))
    });
  }
  next();
}
