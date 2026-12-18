import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1734200000000 implements MigrationInterface {
  name = "InitialSchema1734200000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "admin_users" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" character varying(120) NOT NULL,
        "email" character varying(254) NOT NULL,
        "password_hash" text NOT NULL,
        "role" character varying(32) NOT NULL DEFAULT 'ADMIN',
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_admin_users" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_admin_users_email" UNIQUE ("email")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "services" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "title" character varying(160) NOT NULL,
        "slug" character varying(160) NOT NULL,
        "description" text NOT NULL,
        "detail" text,
        "icon" character varying(80),
        "tags" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "order" integer NOT NULL DEFAULT 0,
        "published" boolean NOT NULL DEFAULT true,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_services" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_services_slug" UNIQUE ("slug")
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_services_published_order" ON "services" ("published", "order")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "projects" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "title" character varying(180) NOT NULL,
        "slug" character varying(180) NOT NULL,
        "category" character varying(160) NOT NULL,
        "description" text NOT NULL,
        "client" character varying(160),
        "industry" character varying(160),
        "scope" text,
        "challenge" text,
        "solution" text,
        "results" text,
        "cover_image" text,
        "gallery" text,
        "project_url" text,
        "published" boolean NOT NULL DEFAULT true,
        "featured" boolean NOT NULL DEFAULT false,
        "is_demo" boolean NOT NULL DEFAULT false,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_projects" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_projects_slug" UNIQUE ("slug")
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_projects_published_featured" ON "projects" ("published", "featured", "created_at" DESC)
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "testimonials" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" character varying(140) NOT NULL,
        "role" character varying(160),
        "quote" text NOT NULL,
        "avatar" text,
        "published" boolean NOT NULL DEFAULT true,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_testimonials" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "insights" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "title" character varying(200) NOT NULL,
        "slug" character varying(200) NOT NULL,
        "excerpt" text,
        "content" text NOT NULL,
        "cover_image" text,
        "author" character varying(120),
        "published" boolean NOT NULL DEFAULT true,
        "published_at" TIMESTAMP WITH TIME ZONE,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_insights" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_insights_slug" UNIQUE ("slug")
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_insights_published_created" ON "insights" ("published", "created_at" DESC)
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "team_members" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" character varying(140) NOT NULL,
        "role" character varying(140) NOT NULL,
        "location" character varying(140),
        "bio" text NOT NULL,
        "photo" text,
        "linkedin" text,
        "instagram" text,
        "email" character varying(254),
        "order" integer NOT NULL DEFAULT 0,
        "published" boolean NOT NULL DEFAULT true,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_team_members" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "inquiries" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "name" character varying(100) NOT NULL,
        "email" character varying(254) NOT NULL,
        "service" character varying(100) NOT NULL,
        "message" text NOT NULL,
        "status" character varying(24) NOT NULL DEFAULT 'NEW',
        "replies" jsonb NOT NULL DEFAULT '[]'::jsonb,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_inquiries" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_inquiries_status" ON "inquiries" ("status")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "outbound_emails" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "inquiry_id" uuid,
        "to_email" character varying(254) NOT NULL,
        "subject" character varying(200) NOT NULL,
        "message" text NOT NULL,
        "provider_id" character varying(200),
        "status" character varying(24) NOT NULL DEFAULT 'SENT',
        "kind" character varying(48) NOT NULL DEFAULT 'INQUIRY_REPLY',
        "sent_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_outbound_emails" PRIMARY KEY ("id"),
        CONSTRAINT "FK_outbound_emails_inquiry" FOREIGN KEY ("inquiry_id") REFERENCES "inquiries"("id") ON DELETE SET NULL
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_outbound_emails_inquiry_id" ON "outbound_emails" ("inquiry_id")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "site_settings" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "key" character varying(120) NOT NULL,
        "value" text NOT NULL DEFAULT '',
        "setting_group" character varying(80),
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_site_settings" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_site_settings_key" UNIQUE ("key")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "site_settings"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "outbound_emails"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "inquiries"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "team_members"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "insights"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "testimonials"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "projects"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "services"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "admin_users"`);
  }
}
