const { Product, Category } = require('../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  const product = await Product.create({
    ...req.body,
    createdBy: req.user.userId,
  });

  res.status(201).json(product);
};

exports.update = async (req, res) => {
  await Product.update(
    {
      ...req.body,
      updatedBy: req.user.userId,
    },
    { where: { id: req.params.id } }
  );

  res.json({ message: 'Product updated' });
};

exports.list = async (req, res) => {
  const {
    page = 1,
    limit = 5,
    search = '',
    sort = 'asc',
    category = '',
  } = req.query;

  const offset = (page - 1) * limit;

  const products = await Product.findAndCountAll({
    where: {
      name: { [Op.iLike]: `%${search}%` },
    },
    include: [
      {
        model: Category,
        where: category ? { name: category } : undefined,
      },
    ],
    order: [['price', sort.toUpperCase()]],
    limit: Number(limit),
    offset,
  });

  res.json({
    total: products.count,
    page: Number(page),
    data: products.rows,
  });
};

exports.remove = async (req, res) => {
  await Product.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Product deleted' });
};
