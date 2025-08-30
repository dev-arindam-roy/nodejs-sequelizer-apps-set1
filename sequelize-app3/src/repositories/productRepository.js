// src/repositories/productRepository.js
const { Product } = require('../database/models');

class ProductRepository {
  async findAll() {
    return await Product.findAll();
  }

  async findById(id) {
    return await Product.findByPk(id);
  }

  async findByName(name) {
    return await Product.findOne({ where: { name } });
  }

  async create(data) {
    return await Product.create(data);
  }

  async update(id, data) {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return await product.update(data);
  }

  async delete(id) {
    const deleted = await Product.destroy({ where: { id } });
    return deleted; // returns number of rows deleted (0 or 1)
  }
}

module.exports = new ProductRepository();
