import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "testimonials" })
export class Testimonial {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 140 })
  name: string;

  @Column({ type: "varchar", length: 160, nullable: true })
  role: string | null;

  @Column({ type: "text" })
  quote: string;

  @Column({ type: "text", nullable: true })
  avatar: string | null;

  @Column({ type: "boolean", default: true })
  published: boolean;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
