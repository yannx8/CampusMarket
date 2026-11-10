const db = require('../config/db');

class ItemModel {
  static async getAll() {
    const [rows] = await db.execute('SELECT * FROM items ORDER BY created_at DESC');
    return rows;
  }

  static async getById(id) {
    const [rows] = await db.execute('SELECT * FROM items WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { title, price, category, seller } = data;
    const [result] = await db.execute(
      'INSERT INTO items (title, price, category, seller) VALUES (?, ?, ?, ?)',
      [title, price, category, seller || 'Anonymous']
    );
    return { id: result.insertId, ...data };
  }

  static async update(id, data) {
    const { title, price, category, seller } = data;
    const [result] = await db.execute(
      'UPDATE items SET title = ?, price = ?, category = ?, seller = ? WHERE id = ?',
      [title, price, category, seller, id]
    );

    if (result.affectedRows === 0) return null;
    return { id, ...data };
  }

  static async delete(id) {
    const [result] = await db.execute('DELETE FROM items WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = ItemModel;