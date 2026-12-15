import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "services" })
export class Service {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 160 })
  title: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 160, unique: true })
  slug: string;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "text", nullable: true })
  detail: string | null;

  @Column({ type: "varchar", length: 80, nullable: true })
  icon: string | null;

  @Column({ type: "jsonb", default: () => "'[]'::jsonb" })
  tags: string[];

  @Column({ type: "int", default: 0 })
  order: number;

  @Column({ type: "boolean", default: true })
  published: boolean;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
