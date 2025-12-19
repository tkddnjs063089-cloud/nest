import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthsService } from './auths.service';
import { AuthsController } from './auths.controller';
import { Users } from '../users/entities/user.entity';
import { ConfigService } from '@nestjs/config';
import { Refreshtokents } from './entities/Refreshtokents.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users, Refreshtokents]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('TOKEN_SECRET_KEY'),
        signOptions: {
          expiresIn: configService.get('TOKEN_EXPIRES_TIME'),
          issuer: configService.get('TOKEN_ISSUER'),
        },
      }),
    }),
  ],
  controllers: [AuthsController],
  providers: [AuthsService],
})
export class AuthsModule {}
