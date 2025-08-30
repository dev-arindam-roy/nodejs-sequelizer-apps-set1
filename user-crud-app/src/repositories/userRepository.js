const pool = require("../config/db");

const userRepository = {
  async getAll() {
    const [rows] = await pool.query("SELECT * FROM users");
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);
    return rows[0];
  },

  async create(user) {
    const [result] = await pool.query(
      "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
      [user.name, user.email, user.age]
    );
    return { id: result.insertId, ...user };
  },

  async update(id, user) {
    await pool.query(
      "UPDATE users SET name=?, email=?, age=? WHERE id=?",
      [user.name, user.email, user.age, id]
    );
    return { id, ...user };
  },

  async remove(id) {
    await pool.query("DELETE FROM users WHERE id=?", [id]);
    return { message: "User deleted successfully" };
  },
};

module.exports = userRepository;
