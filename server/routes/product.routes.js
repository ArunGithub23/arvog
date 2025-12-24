const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validation.middleware');
const controller = require('../controllers/product.controller');
const {
  createProductValidation,
  updateProductValidation,
  listProductValidation,
} = require('../validators/product.validators');

router.post(
  '/create',
  auth,
  createProductValidation,
  validate,
  controller.create
);

router.put(
  '/:id',
  auth,
  updateProductValidation,
  validate,
  controller.update
);

router.get(
  '/',
  auth,
  listProductValidation,
  validate,
  controller.list
);

router.delete('/:id', auth, controller.remove);

module.exports = router;
