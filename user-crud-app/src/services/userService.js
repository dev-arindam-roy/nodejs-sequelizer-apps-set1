const userRepository = require("../repositories/userRepository");

const userService = {
  async getAllUsers() {
    return await userRepository.getAll();
  },

  async getUserById(id) {
    return await userRepository.getById(id);
  },

  async createUser(userData) {
    return await userRepository.create(userData);
  },

  async updateUser(id, userData) {
    return await userRepository.update(id, userData);
  },

  async deleteUser(id) {
    return await userRepository.remove(id);
  },
};

module.exports = userService;
