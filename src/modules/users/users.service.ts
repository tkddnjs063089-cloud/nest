import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private userRepository: Repository<Users>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const { password, ...userData } = createUserDto as {
      password: string;
    } & CreateUserDto &
      Users;
    const users = this.userRepository.create({
      ...userData,
      password: await bcrypt.hash(password, 10),
    });
    await this.userRepository.save(users);
    return '유저 생성 완료';
  }

  async remove(email: string) {
    const users = await this.userRepository.findOne({ where: { email } });
    if (!users) {
      throw new NotFoundException(
        `${email} 메일 주소의 유저를 찾을 수 없습니다.`,
      );
    }
    await this.userRepository.delete(users.id);
    return { message: `${email} 메일 주소의 유저를 삭제 했습니다.` };
  }
}
