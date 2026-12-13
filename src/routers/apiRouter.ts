import express, { type Router, type Request, type Response } from 'express';
import { SantaGroup } from '../models/santasGroup.ts';
import { SecretSanta } from '../models/santas.ts';
import type { NextFunction } from 'connect';
import {
  registerSanta,
  signInSanta,
  protectRoute,
} from '../controllers/auth.ts';

const apiRouter: Router = express.Router();

apiRouter.post('/santa/register', registerSanta);
apiRouter.post('/santa/sign-in', signInSanta);

apiRouter.use(protectRoute);

apiRouter.route('/santa').get(async (req: Request, res: Response) => {
  const document = await SecretSanta.findById(req.santa?.id);

  console.log(document);

  if (!document) throw new Error('Problem finding that Secret Santa!');

  res.status(200).json({ data: document });
});

apiRouter
  .route('/santa-group')
  .get(async (req: Request, res: Response, next: NextFunction) => {
    const document = await SantaGroup.find();

    console.log(document);

    res.status(200).json({
      status: 'success',
      message: 'hello there!',
      data: { document },
    });
  })
  .post(async (req: Request, res: Response, next: NextFunction) => {
    const { groupName, groupSize, spendingLimit } = req.body;

    const santas: string[] = req.santa ? [req.santa.id] : ['defaultSanta'];

    const document = await SantaGroup.create({
      groupName,
      groupSize,
      spendingLimit,
      santas,
    });

    res.status(200).json({
      status: 'success',
      message: 'Group successfully created',
      data: { document },
    });
  });

apiRouter.get(
  '/santa-group/:id',
  protectRoute,
  async (req: Request, res: Response) => {
    const groupId: string | string[] = req.params.id;

    const santaGroup = await SantaGroup.findById(groupId);
    if (!santaGroup) throw new Error('Group not found');

    for (let i: number = 0; i < santaGroup.santas.length; i++) {
      if (santaGroup.santas[i].id === req.santa?.id)
        throw new Error('You are already part of this group');
    }

    santaGroup.santas.push(req.santa);

    try {
      await santaGroup.save();
    } catch (error) {
      throw error;
    }

    res.status(200).json({
      status: 'success',
      message: 'you have successfully joined this Secret Santa group',
    });
  },
);

export { apiRouter };
