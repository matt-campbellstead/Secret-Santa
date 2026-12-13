import express, {
  type Router,
  type Request,
  type Response,
  type NextFunction,
} from 'express';
import { SecretSanta } from '../models/santas.ts';
import jwt, { type JwtPayload, type Secret } from 'jsonwebtoken';

const ACCESS_TTL = '10m';
let secret: Secret = process.env.JWT_SECRET
  ? '' + process.env.JWT_SECRET
  : 'default-secret';

function signAccessToken(user: any): string {
  const payload: object = { id: user._id.toString(), name: user.name };
  const token = jwt.sign(payload, secret, { expiresIn: ACCESS_TTL });
  return token;
}

function setAccessCookie(res: Response, accessToken: string): void {
  const isProd: boolean = process.env.NODE_ENV === 'production';
  res.cookie('access_token', accessToken, {
    httpOnly: isProd,
    secure: isProd,
    sameSite: 'strict',
    maxAge: 60 * 10 * 1000,
  });
}

function verifyToken(token: string, secret: Secret): Promise<JwtPayload> {
  return new Promise((resolve, reject) => {
    jwt.verify(token, secret, (err, decoded) => {
      if (err) reject(err);
      else if (!decoded || typeof decoded === 'string')
        reject(new Error('Token payload is not an object'));
      else resolve(decoded);
    });
  });
}

async function registerSanta(req: Request, res: Response): Promise<void> {
  const { name, password, passwordConfirm, wishlist } = req.body;

  const document = await SecretSanta.create({
    name,
    password,
    passwordConfirm,
    wishlist,
  });

  res.status(200).json({
    status: 'success',
    message: 'new secret santa successfully registered.',
    data: { document },
  });
}

async function signInSanta(req: Request, res: Response): Promise<void> {
  const { name, password } = req.body;
  console.log(req.body);

  const santa = await SecretSanta.findOne({ name }).select('+password');

  if (!santa || !(await santa.correctPassword(password, santa.password)))
    throw new Error('User or password are wrong!');

  santa.password = '';
  santa.passwordConfirm = '';

  const token: string = signAccessToken(santa);

  setAccessCookie(res, token);

  res.status(200).json({
    status: 'success',
    message: 'Santa successfully signed in',
  });
}

async function protectRoute(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  let token: string;

  token = req.cookies.access_token ? req.cookies.access_token : null;

  if (!token)
    throw new Error(
      'You are not signed in. Please sign in to climb down this chimney chute!',
    );

  let decoded;

  try {
    decoded = await verifyToken(token, secret);
  } catch (error) {
    throw error;
  }

  const currentSanta = await SecretSanta.findById(decoded.id);

  if (!currentSanta)
    throw new Error('The santa associated with this token no longer exists');

  req.santa = {
    id: currentSanta._id.toString(),
    name: currentSanta.name,
    wishlist: currentSanta.wishlist,
    beneficiaries: currentSanta.beneficiaries,
  };

  next();
}

export { registerSanta, signInSanta, protectRoute };
