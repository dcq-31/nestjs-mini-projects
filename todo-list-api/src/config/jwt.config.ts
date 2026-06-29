import { registerAs } from '@nestjs/config';
import { SignOptions } from 'jsonwebtoken';

type JwtExpiresIn = NonNullable<SignOptions['expiresIn']>;

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXPIRES_IN as JwtExpiresIn,
}));
