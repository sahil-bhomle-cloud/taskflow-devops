const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'taskflow',
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10
});

async function initDb() {
  for (let i = 0; i < 30; i++) {
    try {
      await pool.query(
        'CREATE TABLE IF NOT EXISTS tasks (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255) NOT NULL)'
      );
      console.log('Database ready');
      return;
    } catch (e) {
      console.log('Waiting for database...');
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  console.error('Database not reachable');
}

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/tasks', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM tasks');
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'database error' });
  }
});

app.post('/api/tasks', async (req, res) => {
  const { title } = req.body || {};
  if (!title || typeof title !== 'string') return res.status(400).json({ error: 'title required' });
  try {
    const [result] = await pool.query('INSERT INTO tasks (title) VALUES (?)', [title.slice(0, 255)]);
    res.status(201).json({ id: result.insertId, title });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'database error' });
  }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    res.status(204).end();
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'database error' });
  }
});

if (require.main === module) {
  initDb().then(() => app.listen(3000, () => console.log('Backend on 3000')));
}

module.exports = app;
