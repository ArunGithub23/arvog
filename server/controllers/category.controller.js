// controllers/category.controller.js
const { Category } = require('../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  const category = await Category.create({
    name: req.body.name,
    createdBy: req.user.userId,
  });

  res.status(201).json(category);
};

exports.update = async (req, res) => {
  await Category.update(
    {
      ...req.body,
      updatedBy: req.user.userId,
    },
    { where: { id: req.params.id } }
  );

  res.json({ message: 'Category updated' });
};

exports.list = async (req, res) => {
  const { page = 1, limit = 10, search = '' } = req.query;

  const offset = (page - 1) * limit;

  const result = await Category.findAndCountAll({
    where: {
      name: { [Op.iLike]: `%${search}%` },
    },
    limit: Number(limit),
    offset,
    order: [['createdAt', 'DESC']],
  });

  res.json({
    total: result.count,
    page: Number(page),
    data: result.rows,
  });
};

exports.remove = async (req, res) => {
  await Category.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Category deleted' });
};
