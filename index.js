// import packages
import express from 'express';
import morgan from 'morgan';
import mysql from 'mysql';
import 'dotenv/config';
// import tasks from './tasks.json' with { type: 'json' };

// app object
const app = express();
// global middleware
app.use(express.static('public'));
app.use(express.json());
app.use(morgan('dev'));
// database connection
const conn = mysql.createConnection({
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

conn.connect(err => {
  if (err) console.error(err);
  console.log(`DB connected @ ${process.env.DB_HOST}:${process.env.DB_PORT}`);
}); 

// API endpoints
app.get('/api/tasks', (req, res) => {
  conn.query('SELECT * FROM tasks', (err, rs) => {
    res.status(200).json(rs);
  });
});

app.put('/api/tasks/:id', (req, res) => {
  const { description, done } = req.body;
  const id = req.params.id;
  console.log([description, done, id]);
  const queryString = 'UPDATE tasks SET description = COALESCE(?, description), done = COALESCE(?, done) WHERE id = ?';
  conn.query(queryString, [description, done, id], (err, rs) => {
    res.status(200).json({ msg: 'Task updated!' });
  });
});

app.post('/api/tasks', (req, res) => {
  const { description } = req.body;
  const queryString = 'INSERT INTO tasks(description) VALUES (?)';
  conn.query(queryString, [description], (err, rs) => {
    res.status(201).json({ msg: 'Task created!' });
  });
});

app.delete('/api/tasks/:id', (req, res) => {
  conn.query('DELETE FROM tasks WHERE id = ?', [req.params.id], (err, rs) => {
    res.status(200).json({ msg: 'Task removed!' });
  });
});

// listen
app.listen(process.env.PORT, () => {
  console.log(`Server up and running, listening on port ${process.env.PORT}`);
});