import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateGunDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;
}
