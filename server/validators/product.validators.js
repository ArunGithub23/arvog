const { body, param, query } = require('express-validator');

exports.createProductValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required'),

  body('price')
    .isFloat({ gt: 0 })
    .withMessage('Price must be greater than 0'),

  body('categoryId')
    .isUUID()
    .withMessage('Valid categoryId is required'),

  body('image')
    .optional()
    .isString(),
];

exports.updateProductValidation = [
  param('id')
    .isUUID()
    .withMessage('Invalid product id'),

  body('name').optional().trim().notEmpty(),
  body('price').optional().isFloat({ gt: 0 }),
  body('categoryId').optional().isUUID(),
  body('image').optional().isString(),
];

exports.listProductValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),

  query('sort')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('Sort must be asc or desc'),

  query('search').optional().isString(),
  query('category').optional().isString(),
];
