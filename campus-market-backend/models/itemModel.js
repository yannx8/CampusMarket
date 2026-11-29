const db = require('../config/db');
class ItemModel {
  static async getFilteredAndPaged(search, category, minPrice, maxPrice, limit, offset) {
    let query = 'SELECT * FROM items WHERE 1=1';
    let params = [];
    if(search) {
      query += ' AND title LIKE ?';
      params.push(`%${search}%`);
    }
    if(category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if(minPrice) {
      query += ' AND price >= ?';
      params.push(minPrice);
    }
    if(maxPrice) {
      query += ' AND price <= ?';
      params.push(maxPrice);
    }
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));
    const [rows] = await db.query(query, params);
    return rows;
  }
  static async getById(id) {
    const [rows] = await db.execute('SELECT * FROM items WHERE id = ?', [id]);
    return rows[0];
  }
  static async create(data) {
    const { title, price, category, image_url, user_id } = data;
    const [result] = await db.execute(
      'INSERT INTO items (title, price, category, image_url, user_id) VALUES (?, ?, ?, ?, ?)',
      [title, price, category, image_url || null, user_id]
    );
    return { id: result.insertId, ...data };
  }
  static async delete(id) {
    const [result] = await db.execute('DELETE FROM items WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}
module.exports = ItemModel;
