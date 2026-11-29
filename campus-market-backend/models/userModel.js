const db = require('../config/db');
class UserModel {
  static async getByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }
  static async create(name, email, hashedPassword, role) {
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, role || 'buyer']
    );
    return { id: result.insertId, name, email, role: role || 'buyer' };
  }
}
module.exports = UserModel;
