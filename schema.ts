import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const applicants = pgTable("applicants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  resumeText: text("resume_text").notNull(),
  sopText: text("sop_text").notNull(),
  skills: text("skills").array().notNull(),
  location: text("location").notNull(),
  degree: text("degree").notNull(),
  psychAnswers: integer("psych_answers").array().notNull(),
  embedding: real("embedding").array(),
});

export const internships = pgTable("internships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orgName: text("org_name").notNull(),
  roleTitle: text("role_title").notNull(),
  description: text("description").notNull(),
  skillsRequired: text("skills_required").array().notNull(),
  location: text("location").notNull(),
  capacity: integer("capacity").notNull(),
  embedding: real("embedding").array(),
});

export const matches = pgTable("matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicantId: varchar("applicant_id").notNull(),
  internshipId: varchar("internship_id").notNull(),
  xsScore: integer("xs_score").notNull(),
  embeddingScore: real("embedding_score").notNull(),
  skillScore: real("skill_score").notNull(),
  psychScore: real("psych_score").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertApplicantSchema = createInsertSchema(applicants).omit({
  id: true,
  embedding: true,
});

export const insertInternshipSchema = createInsertSchema(internships).omit({
  id: true,
  embedding: true,
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Applicant = typeof applicants.$inferSelect;
export type InsertApplicant = z.infer<typeof insertApplicantSchema>;
export type Internship = typeof internships.$inferSelect;
export type InsertInternship = z.infer<typeof insertInternshipSchema>;
export type Match = typeof matches.$inferSelect;
export type InsertMatch = z.infer<typeof insertMatchSchema>;