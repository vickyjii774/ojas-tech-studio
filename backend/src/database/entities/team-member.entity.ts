import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "team_members" })
export class TeamMember {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 140 })
  name: string;

  @Column({ type: "varchar", length: 140 })
  role: string;

  @Column({ type: "varchar", length: 140, nullable: true })
  location: string | null;

  @Column({ type: "text" })
  bio: string;

  @Column({ type: "text", nullable: true })
  photo: string | null;

  @Column({ type: "text", nullable: true })
  linkedin: string | null;

  @Column({ type: "text", nullable: true })
  instagram: string | null;

  @Column({ type: "varchar", length: 254, nullable: true })
  email: string | null;

  @Column({ type: "int", default: 0 })
  order: number;

  @Column({ type: "boolean", default: true })
  published: boolean;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
