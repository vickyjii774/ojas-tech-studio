import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

export type InquiryStatus = "NEW" | "CONTACTED" | "IN_PROGRESS" | "CLOSED";

export interface InquiryReply {
  subject: string;
  message: string;
  sentAt: string;
  providerId: string | null;
}

@Entity({ name: "inquiries" })
export class Inquiry {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: "varchar", length: 100 })
  name: string;

  @Column({ type: "varchar", length: 254 })
  email: string;

  @Column({ type: "varchar", length: 100 })
  service: string;

  @Column({ type: "text" })
  message: string;

  @Index()
  @Column({ type: "varchar", length: 24, default: "NEW" })
  status: InquiryStatus;

  @Column({ type: "jsonb", default: () => "'[]'::jsonb" })
  replies: InquiryReply[];

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
