// src/services/productService.js
const productRepository = require('../repositories/productRepository');
const validate = require('../utils/validate');
const { createProductSchema, updateProductSchema } = require('../validations/productValidation');

class ProductService {
  async listProducts() {
    return await productRepository.findAll();
  }

  async getProductById(id) {
    const product = await productRepository.findById(id);
    if (!product) {
      const err = new Error('Product not found');
      err.statusCode = 404;
      throw err;
    }
    return product;
  }

  async createProduct(payload) {
    const data = validate(createProductSchema, payload);

    // optional business rule: unique product name
    const existing = await productRepository.findByName(data.name);
    if (existing) {
      const err = new Error('Product with this name already exists');
      err.statusCode = 400;
      throw err;
    }

    return await productRepository.create(data);
  }

  async updateProduct(id, payload) {
    const data = validate(updateProductSchema, payload);
    const updated = await productRepository.update(id, data);
    if (!updated) {
      const err = new Error('Product not found');
      err.statusCode = 404;
      throw err;
    }
    return updated;
  }

  async deleteProduct(id) {
    const deleted = await productRepository.delete(id);
    if (!deleted) {
      const err = new Error('Product not found');
      err.statusCode = 404;
      throw err;
    }
    return true;
  }
}

module.exports = new ProductService();
