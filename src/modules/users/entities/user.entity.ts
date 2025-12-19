import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Refreshtokents } from '../../auths/entities/Refreshtokents.entity';

@Index('email', ['email'], { unique: true })
@Entity('users', { schema: 'armory' })
export class Users {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column('varchar', { name: 'email', unique: true, length: 255 })
  email: string;

  @Column('varchar', { name: 'password', length: 255 })
  password: string;

  @OneToMany(() => Refreshtokents, (refreshtokents) => refreshtokents.user)
  refreshtokents: Refreshtokents[];
}
