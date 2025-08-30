const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validate = require("../middlewares/validate");
const { createUserSchema, updateUserSchema } = require("../validations/userValidation");

router.get('/', (req, res) => userController.getAll(req, res));
router.get('/:id', (req, res) => userController.getById(req, res));
router.post('/', validate(createUserSchema), (req, res) => userController.create(req, res));
router.put('/:id', validate(updateUserSchema), (req, res) => userController.update(req, res));
router.delete('/:id', (req, res) => userController.delete(req, res));


module.exports = router;
