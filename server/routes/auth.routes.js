const router = require('express').Router();
const controller = require('../controllers/user.controller');
const validate = require('../middlewares/validation.middleware');
const {
  registerValidation,
  loginValidation,
} = require('../validators/auth.validators');

router.post(
  '/register',
  registerValidation,
  validate,
  controller.register
);

router.post(
  '/login',
  loginValidation,
  validate,
  controller.login
);

module.exports = router;
