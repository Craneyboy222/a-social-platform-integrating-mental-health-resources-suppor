import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  action: string;

  @Column()
  entity: string;

  @Column('jsonb')
  changes: any;

  @CreateDateColumn()
  createdAt: Date;

  @Column()
  userId: number;
}