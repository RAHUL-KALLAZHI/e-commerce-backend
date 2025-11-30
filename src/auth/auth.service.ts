import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service';
import { LoginDto, RegisterDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.users.create({
      ...dto,
      password: hashed,
    });

    return user;
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email);

    if (!user || !(await bcrypt.compare(dto.password, user.password ?? ''))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.jwt.sign({ userId: user.id, role: user.role });

    return { token, user };
  }
}
