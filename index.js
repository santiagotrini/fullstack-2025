import express from 'express';
import morgan from 'morgan';
import mysql from 'mysql';
// import tasks from './tasks.json' with { type: 'json' };
import 'dotenv/config';
const app = express();
app.use(express.static('public'));
app.use(express.json());
app.use(morgan('dev'));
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
app.get('/api/tasks', (req, res) => {
  conn.query('SELECT * FROM tasks', (err, rs) => {
    res.status(200).json(rs);
  });
});
app.listen(process.env.PORT, () => {
  console.log(`Server up and running, listening on port ${process.env.PORT}`);
});