const userRepository = require('../repositories/userRepository');
const validate = require("../middlewares/validate");
const { createUserSchema, updateUserSchema } = require("../validations/userValidation");

class UserService {
  async getUsers() {
    return await userRepository.findAll();
  }

  async getUserById(id) {
    return await userRepository.findById(id);
  }

  async createUser(payloadData) {
    const validData = validate(createUserSchema, payloadData);

    // check duplicate email
    const existing = await userRepository.findByEmail(validData.email);
    if (existing) {
      throw new Error("Email already exists");
    }

    return await userRepository.create(validData);
  }

  async updateUser(id, payloadData) {
    const validData = validate(updateUserSchema, payloadData);

    const user = await userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }

    return await userRepository.update(id, validData);
  }

  async deleteUser(id) {
    const deleted = await userRepository.delete(id);
    if (!deleted) {
      throw new Error("User not found");
    }
    return deleted;
  }
}

module.exports = new UserService();
