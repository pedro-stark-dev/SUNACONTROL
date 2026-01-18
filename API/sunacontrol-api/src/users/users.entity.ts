import { UserRoleEntity } from 'src/roles/user-role.entity';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  apelido: string;

  @Column({ unique: true })
  cpf: string;

  @Column()
  senha: string;

  @CreateDateColumn()
  created_at: Date;
  @OneToMany(() => UserRoleEntity, userRole => userRole.user)
  userRoles: UserRoleEntity[];
}
