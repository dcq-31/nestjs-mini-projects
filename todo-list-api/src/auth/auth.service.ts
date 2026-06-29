import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { QueryFailedError } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, RegisterDto } from './dto';
import { AuthResponse } from './types';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponse> {
    const existing = await this.usersService.findByEmail(registerDto.email);

    if (existing) throw new ConflictException('Email already in use');

    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    try {
      const user = await this.usersService.create({
        name: registerDto.name,
        email: registerDto.email,
        passwordHash,
      });

      return this.signToken(user.id, user.email);
    } catch (error) {
      // Postgres unique_violation: the email was taken between the check above
      // and the insert. The unique constraint is the source of truth.
      if (error instanceof QueryFailedError) {
        const driverError = error.driverError as { code?: string };
        if (driverError?.code === '23505') {
          throw new ConflictException('Email already in use');
        }
      }
      throw error;
    }
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const user = await this.usersService.findByEmailWithPassword(
      loginDto.email,
    );

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const passwordMatches = await bcrypt.compare(
      loginDto.password,
      user.passwordHash,
    );

    if (!passwordMatches)
      throw new UnauthorizedException('Invalid credentials');

    return this.signToken(user.id, user.email);
  }

  private async signToken(
    userId: string,
    email: string,
  ): Promise<AuthResponse> {
    const payload = {
      sub: userId,
      email,
    };
    const token = await this.jwtService.signAsync(payload);
    return { token };
  }
}
