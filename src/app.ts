import express, { type Express } from 'express';
import path from 'path';
import { apiRouter } from './routers/apiRouter.ts';
import { viewRouter } from './routers/viewRouter.ts';
import { connectToDb } from './db.ts';
import cookieParser from 'cookie-parser';

const app: Express = express();
const port: any = process.env.PORT || 3000;
console.log(
  path.join(
    import.meta.dirname,
    '..',
    'secret-santa-client/dist',
    'index.html',
  ),
);

connectToDb();

app.use(
  express.static(
    path.join(import.meta.dirname, '..', 'secret-santa-client/dist'),
  ),
);

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.use('/api/v1/data', apiRouter);
app.use('/', viewRouter);

app.listen(port, () =>
  console.log(`Server started, listening on port ${port}`),
);
