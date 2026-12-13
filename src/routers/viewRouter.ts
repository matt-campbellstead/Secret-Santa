import express, {
  type Router,
  type Request,
  type Response,
  type NextFunction,
} from 'express';
import { protectRoute } from '../controllers/auth.ts';
import path from 'path';

const viewRouter: Router = express.Router();

viewRouter.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path !== '/' && req.path !== '/sign-in') {
    next();
    return;
  }

  res.sendFile(
    path.join(
      import.meta.dirname,
      '../..',
      'secret-santa-client/dist',
      'index.html',
    ),
  );
});

viewRouter.use(protectRoute);

viewRouter.use((req: Request, res: Response, next: NextFunction) => {
  res.sendFile(
    path.join(
      import.meta.dirname,
      '../..',
      'secret-santa-client/dist',
      'index.html',
    ),
  );
});

export { viewRouter };
