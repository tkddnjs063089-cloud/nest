import { Module } from '@nestjs/common';
import { GunsService } from './guns.service';
import { GunsController } from './guns.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Guns } from './entities/gun.entity';
import { JwtAuthGuard } from 'src/common/guard/jwt-auth.guard';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forFeature([Guns]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('TOKEN_SECRET_KEY'),
      }),
    }),
  ],
  controllers: [GunsController],
  providers: [GunsService],
})
export class GunsModule {}
