// src/controllers/productController.js
const productService = require('../services/productService');

class ProductController {
  async list(req, res, next) {
    try {
      const products = await productService.listProducts();
      res.json({ status: 'success', data: products });
    } catch (err) {
      next(err);
    }
  }

  async get(req, res, next) {
    try {
      const product = await productService.getProductById(req.params.id);
      res.json({ status: 'success', data: product });
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const product = await productService.createProduct(req.body);
      res.status(201).json({ status: 'success', data: product });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const product = await productService.updateProduct(req.params.id, req.body);
      res.json({ status: 'success', data: product });
    } catch (err) {
      next(err);
    }
  }

  async remove(req, res, next) {
    try {
      await productService.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ProductController();
