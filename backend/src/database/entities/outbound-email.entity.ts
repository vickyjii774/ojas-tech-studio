import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity({ name: "outbound_emails" })
export class OutboundEmail {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Index()
  @Column({ name: "inquiry_id", type: "uuid", nullable: true })
  inquiryId: string | null;

  @Column({ name: "to_email", type: "varchar", length: 254 })
  to: string;

  @Column({ type: "varchar", length: 200 })
  subject: string;

  @Column({ type: "text" })
  message: string;

  @Column({ name: "provider_id", type: "varchar", length: 200, nullable: true })
  providerId: string | null;

  @Column({ type: "varchar", length: 24, default: "SENT" })
  status: string;

  @Column({ type: "varchar", length: 48, default: "INQUIRY_REPLY" })
  kind: string;

  @CreateDateColumn({ name: "sent_at", type: "timestamptz" })
  sentAt: Date;
}
