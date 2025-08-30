const userRepository = require('../repositories/userRepository');

class UserService {
  async getUsers() {
    return await userRepository.findAll();
  }

  async getUserById(id) {
    return await userRepository.findById(id);
  }

  async createUser({ name, email }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw new Error('Email already exists');

    return await userRepository.create({ name, email });
  }

  async updateUser(id, data) {
    return await userRepository.update(id, data);
  }

  async deleteUser(id) {
    return await userRepository.delete(id);
  }
}

module.exports = new UserService();
