import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../users/entities/user.entity';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { Refreshtokents } from './entities/Refreshtokents.entity';

@Injectable()
export class AuthsService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private jwtService: JwtService,
    @InjectRepository(Refreshtokents)
    private readonly refreshtokentsRepository: Repository<Refreshtokents>,
  ) {}
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('이메일 또는 비밀번호가 잘못되었습니다.');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('이메일 또는 비밀번호가 잘못되었습니다.');
    }
    return user;
  }
  async generateAccessToken(user: Users) {
    return this.jwtService.sign(
      { email: user.email, tier: 'bronze' },
      {
        secret: 'pizzaschool',
        expiresIn: '3m',
      },
    );
  }
  async generateRefreshToken(user: Users) {
    const refreshToken = await this.jwtService.sign(
      {
        user: user,
      },
      {
        expiresIn: '1h',
      },
    );
    const hashToken = await bcrypt.hash(refreshToken, 10);
    const newRefreshToken = this.refreshtokentsRepository.create({
      user: user,
      token: hashToken,
      userId: user.id,
      expriesAt: new Date(Date.now() + 1000 * 60 * 60),
    });
    await this.refreshtokentsRepository.save(newRefreshToken);
    return refreshToken;
  }
}
