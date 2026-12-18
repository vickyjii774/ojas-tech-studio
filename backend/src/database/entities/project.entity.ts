import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "projects" })
export class Project {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 180 })
  title: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 180, unique: true })
  slug: string;

  @Column({ type: "varchar", length: 160 })
  category: string;

  @Column({ type: "text" })
  description: string;

  @Column({ type: "varchar", length: 160, nullable: true })
  client: string | null;

  @Column({ type: "varchar", length: 160, nullable: true })
  industry: string | null;

  @Column({ type: "text", nullable: true })
  scope: string | null;

  @Column({ type: "text", nullable: true })
  challenge: string | null;

  @Column({ type: "text", nullable: true })
  solution: string | null;

  @Column({ type: "text", nullable: true })
  results: string | null;

  @Column({ name: "cover_image", type: "text", nullable: true })
  coverImage: string | null;

  @Column({ type: "text", nullable: true })
  gallery: string | null;

  @Column({ name: "project_url", type: "text", nullable: true })
  projectUrl: string | null;

  @Column({ type: "boolean", default: true })
  published: boolean;

  @Column({ type: "boolean", default: false })
  featured: boolean;

  @Column({ name: "is_demo", type: "boolean", default: false })
  isDemo: boolean;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
