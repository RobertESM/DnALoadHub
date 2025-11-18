import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User roles for RBAC
export const userRoles = ["admin", "uploader", "auditor"] as const;
export type UserRole = typeof userRoles[number];

// Process upload states
export const uploadStates = ["pending", "validating", "accepted", "rejected", "completed"] as const;
export type UploadState = typeof uploadStates[number];

// Load frequency/windows
export const loadFrequencies = ["annual", "monthly", "weekly", "on_demand"] as const;
export type LoadFrequency = typeof loadFrequencies[number];

// Column data types
export const columnDataTypes = ["integer", "float", "text", "date", "datetime", "boolean"] as const;
export type ColumnDataType = typeof columnDataTypes[number];

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull(),
  role: text("role").notNull().default("uploader"), // admin, uploader, auditor
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Projects table
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  createdBy: varchar("created_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Processes table
export const processes = pgTable("processes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  fileFormat: text("file_format").notNull(), // csv, excel, txt
  csvDelimiter: text("csv_delimiter"), // ; or ,
  encoding: text("encoding").notNull().default("UTF-8"),
  excelSheet: text("excel_sheet"), // for Excel files
  loadFrequency: text("load_frequency").notNull(), // annual, monthly, weekly, on_demand
  storagePath: text("storage_path").notNull(),
  fileNamingConvention: text("file_naming_convention").notNull(),
  columnDefinitions: jsonb("column_definitions").notNull(), // Array of {name, dataType, required, expectations}
  createdBy: varchar("created_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Upload history table
export const uploadHistory = pgTable("upload_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  processId: varchar("process_id").notNull(),
  projectId: varchar("project_id").notNull(),
  uploadedBy: varchar("uploaded_by").notNull(),
  fileName: text("file_name").notNull(),
  period: text("period").notNull(), // e.g., "2024-11", "2024-Q1", "2024"
  state: text("state").notNull(), // pending, validating, accepted, rejected, completed
  attemptNumber: integer("attempt_number").notNull().default(1),
  tempPath: text("temp_path"),
  finalPath: text("final_path"),
  validationErrors: jsonb("validation_errors"), // Array of {row, column, value, failedExpectations}
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
  validatedAt: timestamp("validated_at"),
  completedAt: timestamp("completed_at"),
});

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const columnExpectationSchema = z.object({
  noNulls: z.boolean().optional(),
  minValue: z.number().optional(),
  maxValue: z.number().optional(),
  minLength: z.number().optional(),
  maxLength: z.number().optional(),
  pattern: z.string().optional(),
  uppercase: z.boolean().optional(),
  lowercase: z.boolean().optional(),
  noSpecialChars: z.boolean().optional(),
  dateFormat: z.string().optional(),
  customRule: z.string().optional(),
});

export const columnDefinitionSchema = z.object({
  name: z.string().min(1, "Column name is required"),
  dataType: z.enum(columnDataTypes),
  required: z.boolean(),
  expectations: columnExpectationSchema.optional(),
});

export const insertProcessSchema = createInsertSchema(processes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  columnDefinitions: z.array(columnDefinitionSchema),
  fileFormat: z.enum(["csv", "excel", "txt"]),
  loadFrequency: z.enum(loadFrequencies),
  csvDelimiter: z.enum([";", ","]).optional(),
});

export const insertUploadHistorySchema = createInsertSchema(uploadHistory).omit({
  id: true,
  uploadedAt: true,
  validatedAt: true,
  completedAt: true,
});

// TypeScript types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

export type Process = typeof processes.$inferSelect;
export type InsertProcess = z.infer<typeof insertProcessSchema>;
export type ColumnDefinition = z.infer<typeof columnDefinitionSchema>;
export type ColumnExpectation = z.infer<typeof columnExpectationSchema>;

export type UploadHistory = typeof uploadHistory.$inferSelect;
export type InsertUploadHistory = z.infer<typeof insertUploadHistorySchema>;

// Helper types for validation errors
export interface ValidationError {
  row: number;
  column: string;
  value: any;
  failedExpectations: string[];
}

// Helper types for process with project info
export interface ProcessWithProject extends Process {
  projectName: string;
}

// Helper types for upload with details
export interface UploadWithDetails extends UploadHistory {
  projectName: string;
  processName: string;
  uploaderName: string;
}
