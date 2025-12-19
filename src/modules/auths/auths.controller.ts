import {
  Controller,
  Post,
  Body,
  Res,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthsService } from './auths.service';
import { LoginDto } from './dto/login.dto';
import type { Request } from 'express';

@Controller('auths')
export class AuthsController {
  constructor(private readonly authsService: AuthsService) {}

  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res) {
    const user = await this.authsService.login(loginDto);
    const accessToken = await this.authsService.generateAccessToken(user);
    const refreshToken = await this.authsService.generateRefreshToken(user);
    // res: 응답 객체, 클라이언트에게 데이터와 쿠키를 전달하는 역할
    // cookie: 응답 헤더에 쿠키를 설정 (이 경우 refreshToken)
    // 'refreshToken': 쿠키의 이름, 리프레시 토큰을 저장
    // refreshToken: 실제로 저장되는 JWT 리프레시 토큰 값
    // 옵션 객체 (세 번째 인자):
    //   httpOnly: JS에서 읽을 수 없게 하여 XSS 보호
    //   secure: HTTPS에서만 전송
    //   sameSite: CSRF 공격 방어, lax로 기본 보안 적용
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
    });
    return { accessToken };
  }
  @Post('refresh')
  async refresh(@Req() request: Request) {
    const { refreshToken } = request.cookies;
    if (!refreshToken) {
      throw new UnauthorizedException('리프레시 토큰이 없습니다.');
    }
    let payload: any;
    try {
      payload = (this.authsService as any).jwtService.verify(refreshToken);
    } catch (error) {
      throw new UnauthorizedException('리프레시 토큰이 유효하지 않습니다.');
    }
  }
}
