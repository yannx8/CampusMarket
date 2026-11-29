const db = require('../config/db');

const clearDatabase = async () => {
  try {

    await db.execute('SET FOREIGN_KEY_CHECKS = 0');

    await db.execute('TRUNCATE TABLE items');

    await db.execute('TRUNCATE TABLE users');

    await db.execute('SET FOREIGN_KEY_CHECKS = 1');
  } catch(error) {
    console.error('Error clearing test database:', error.message);
  }
};

const closeDatabase = async () => {
  try {

    await db.end();
  } catch(error) {
    console.error('Error closing database pool:', error.message);
  }
};

module.exports = {
  clearDatabase,
  closeDatabase
};
