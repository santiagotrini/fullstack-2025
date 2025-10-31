import express from 'express';
import morgan from 'morgan';
import tasks from './tasks.json' with { type: 'json' };
import 'dotenv/config';
const app = express();
app.use(express.static('public'));
app.use(express.json());
app.use(morgan('dev'));
app.get('/api/tasks', (req, res) => {
  res.status(200).json(tasks);
});
app.listen(process.env.PORT, () => {
  console.log(`Server up and running, listening on port ${process.env.PORT}`);
});