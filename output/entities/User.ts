import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("user", { schema: "armory" })
export class User {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("varchar", { name: "email", length: 255 })
  email: string;

  @Column("varchar", { name: "password", length: 255 })
  password: string;
}
