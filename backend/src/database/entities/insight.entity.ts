import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "insights" })
export class Insight {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 200 })
  title: string;

  @Index({ unique: true })
  @Column({ type: "varchar", length: 200, unique: true })
  slug: string;

  @Column({ type: "text", nullable: true })
  excerpt: string | null;

  @Column({ type: "text" })
  content: string;

  @Column({ name: "cover_image", type: "text", nullable: true })
  coverImage: string | null;

  @Column({ type: "varchar", length: 120, nullable: true })
  author: string | null;

  @Column({ type: "boolean", default: true })
  published: boolean;

  @Column({ name: "published_at", type: "timestamptz", nullable: true })
  publishedAt: Date | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
