import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class TimeguardGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const now = new Date();
    const hour = now.getHours();

    // 오후 1시(13시) ~ 2시(14시) 사이만 허용
    if (hour < 13 || hour >= 14) {
      throw new ForbiddenException(
        '오후 1시 ~ 2시 사이에만 요청이 가능합니다.',
      );
    }

    return true;
  }
}
