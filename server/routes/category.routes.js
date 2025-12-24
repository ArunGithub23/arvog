const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validation.middleware');
const controller = require('../controllers/category.controller');
const {
  createCategoryValidation,
  updateCategoryValidation,
  listCategoryValidation,
} = require('../validators/categories.validators');

router.post(
  '/create',
  auth,
  createCategoryValidation,
  validate,
  controller.create
);

router.put(
  '/:id',
  auth,
  updateCategoryValidation,
  validate,
  controller.update
);

router.get(
  '/',
  auth,
  listCategoryValidation,
  validate,
  controller.list
);

router.delete('/:id', auth, controller.remove);

module.exports = router;
