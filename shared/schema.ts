import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  integer,
  decimal,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  userType: varchar("user_type").notNull().default("borrower"), // super_admin, admin, lender, broker, broker_admin, borrower, investor
  companyName: varchar("company_name"),
  phone: varchar("phone"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const borrowerApplications = pgTable("borrower_applications", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  businessName: varchar("business_name").notNull(),
  businessType: varchar("business_type").notNull(),
  yearsInBusiness: integer("years_in_business").notNull(),
  annualRevenue: decimal("annual_revenue", { precision: 15, scale: 2 }).notNull(),
  loanAmount: decimal("loan_amount", { precision: 15, scale: 2 }).notNull(),
  loanPurpose: varchar("loan_purpose").notNull(),
  propertyType: varchar("property_type"),
  propertyAddress: text("property_address"),
  creditScore: integer("credit_score"),
  businessDescription: text("business_description"),
  financialDocuments: jsonb("financial_documents"),
  status: varchar("status").notNull().default("pending"), // pending, approved, rejected, matched
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const lenderProfiles = pgTable("lender_profiles", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  institutionName: varchar("institution_name").notNull(),
  institutionType: varchar("institution_type").notNull(), // bank, credit_union, private_equity, etc.
  licenseNumber: varchar("license_number"),
  minimumLoanAmount: decimal("minimum_loan_amount", { precision: 15, scale: 2 }),
  maximumLoanAmount: decimal("maximum_loan_amount", { precision: 15, scale: 2 }),
  preferredLoanTypes: text("preferred_loan_types").array(),
  preferredPropertyTypes: text("preferred_property_types").array(),
  minimumCreditScore: integer("minimum_credit_score"),
  maxLtv: decimal("max_ltv", { precision: 5, scale: 2 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const matches = pgTable("matches", {
  id: serial("id").primaryKey(),
  borrowerApplicationId: integer("borrower_application_id").notNull().references(() => borrowerApplications.id),
  lenderProfileId: integer("lender_profile_id").notNull().references(() => lenderProfiles.id),
  matchScore: decimal("match_score", { precision: 5, scale: 2 }),
  status: varchar("status").notNull().default("pending"), // pending, accepted, rejected, closed
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  email: varchar("email").notNull(),
  company: varchar("company"),
  interest: varchar("interest").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const uploadedFiles = pgTable("uploaded_files", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  boxFileId: varchar("box_file_id").notNull(),
  fileName: varchar("file_name").notNull(),
  fileSize: integer("file_size").notNull(),
  fileType: varchar("file_type").notNull(),
  category: varchar("category").notNull().default("financial_document"),
  downloadUrl: text("download_url"),
  sharedLink: text("shared_link"),
  applicationId: integer("application_id").references(() => borrowerApplications.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schemas for validation
export const upsertUserSchema = createInsertSchema(users);
export const insertBorrowerApplicationSchema = createInsertSchema(borrowerApplications).omit({
  id: true,
  userId: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});
export const insertLenderProfileSchema = createInsertSchema(lenderProfiles).omit({
  id: true,
  userId: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
});
export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
});
export const insertUploadedFileSchema = createInsertSchema(uploadedFiles).omit({
  id: true,
  userId: true,
  createdAt: true,
});

// Types
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type BorrowerApplication = typeof borrowerApplications.$inferSelect;
export type InsertBorrowerApplication = z.infer<typeof insertBorrowerApplicationSchema>;
export type LenderProfile = typeof lenderProfiles.$inferSelect;
export type InsertLenderProfile = z.infer<typeof insertLenderProfileSchema>;
export type Match = typeof matches.$inferSelect;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type UploadedFile = typeof uploadedFiles.$inferSelect;
export type InsertUploadedFile = z.infer<typeof insertUploadedFileSchema>;
