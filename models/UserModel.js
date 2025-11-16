const pool = require('../Config/db');

async function findByUsername(username) {
  try {
    const [rows] = await pool.query('SELECT id, username, password FROM users WHERE username = ?', [username]);
    return rows[0];
  } catch (err) {
    console.error('findByUsername error:', err.message);
    throw err;
  }
}

async function findById(id) {
  try {
    const [rows] = await pool.query('SELECT id, username FROM users WHERE id = ?', [id]);
    return rows[0];
  } catch (err) {
    console.error('findById error:', err.message);
    throw err;
  }
}

async function createUser({ username, password }) {
  try {
    const [result] = await pool.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, password]);
    return { id: result.insertId, username };
  } catch (err) {
    console.error('createUser error:', err.message);
    throw err;
  }
}

module.exports = { findByUsername, findById, createUser };
