import {
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { ProjectImage } from "@/lib/project-schema";

export * from "./auth-schema"; // written by the Better Auth command line

export const projects = pgTable("projects", {
  id: uuid().primaryKey().defaultRandom(),
  slug: text().notNull().unique(),
  title: text().notNull(),
  summary: text().notNull().default(""),
  year: integer().notNull(),
  kind: text({ enum: ["Personal concept", "Client work"] }).notNull(),
  clientName: text().notNull().default(""),
  role: text().notNull().default(""),
  tools: text().array().notNull().default([]),
  problem: text().notNull().default(""),
  decision: text().notNull().default(""),
  outcome: text().notNull().default(""),
  images: jsonb().$type<ProjectImage[]>().notNull().default([]),
  position: integer().notNull().default(0),
  publishedAt: timestamp({ withTimezone: true }),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const auditLog = pgTable("audit_log", {
  id: uuid().primaryKey().defaultRandom(),
  action: text().notNull(),
  detail: text().notNull(),
  userId: text().notNull(),
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
