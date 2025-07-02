import {
  users,
  borrowerApplications,
  lenderProfiles,
  matches,
  contactSubmissions,
  uploadedFiles,
  type User,
  type UpsertUser,
  type BorrowerApplication,
  type InsertBorrowerApplication,
  type LenderProfile,
  type InsertLenderProfile,
  type Match,
  type ContactSubmission,
  type InsertContactSubmission,
  type UploadedFile,
  type InsertUploadedFile,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Borrower application operations
  createBorrowerApplication(application: InsertBorrowerApplication & { userId: string }): Promise<BorrowerApplication>;
  getBorrowerApplicationsByUser(userId: string): Promise<BorrowerApplication[]>;
  getBorrowerApplication(id: number): Promise<BorrowerApplication | undefined>;
  updateBorrowerApplicationStatus(id: number, status: string): Promise<void>;
  
  // Lender profile operations
  createLenderProfile(profile: InsertLenderProfile & { userId: string }): Promise<LenderProfile>;
  getLenderProfileByUser(userId: string): Promise<LenderProfile | undefined>;
  getActiveLenderProfiles(): Promise<LenderProfile[]>;
  
  // Matching operations
  createMatch(borrowerApplicationId: number, lenderProfileId: number, matchScore: number): Promise<Match>;
  getMatchesForBorrower(borrowerApplicationId: number): Promise<Match[]>;
  getMatchesForLender(lenderProfileId: number): Promise<Match[]>;
  
  // Contact submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  
  // File uploads
  createUploadedFile(file: InsertUploadedFile & { userId: string }): Promise<UploadedFile>;
  getUserFiles(userId: string): Promise<UploadedFile[]>;
  getApplicationFiles(applicationId: number): Promise<UploadedFile[]>;
  deleteUploadedFile(id: number, userId: string): Promise<void>;
  
  // Dashboard data
  getDashboardStats(): Promise<{
    totalFunding: string;
    activeLenders: number;
    successfulDeals: number;
    avgProcessingTime: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Borrower application operations
  async createBorrowerApplication(application: InsertBorrowerApplication & { userId: string }): Promise<BorrowerApplication> {
    const [newApplication] = await db
      .insert(borrowerApplications)
      .values(application)
      .returning();
    return newApplication;
  }

  async getBorrowerApplicationsByUser(userId: string): Promise<BorrowerApplication[]> {
    return await db
      .select()
      .from(borrowerApplications)
      .where(eq(borrowerApplications.userId, userId))
      .orderBy(desc(borrowerApplications.createdAt));
  }

  async getBorrowerApplication(id: number): Promise<BorrowerApplication | undefined> {
    const [application] = await db
      .select()
      .from(borrowerApplications)
      .where(eq(borrowerApplications.id, id));
    return application;
  }

  async updateBorrowerApplicationStatus(id: number, status: string): Promise<void> {
    await db
      .update(borrowerApplications)
      .set({ status, updatedAt: new Date() })
      .where(eq(borrowerApplications.id, id));
  }

  // Lender profile operations
  async createLenderProfile(profile: InsertLenderProfile & { userId: string }): Promise<LenderProfile> {
    const [newProfile] = await db
      .insert(lenderProfiles)
      .values(profile)
      .returning();
    return newProfile;
  }

  async getLenderProfileByUser(userId: string): Promise<LenderProfile | undefined> {
    const [profile] = await db
      .select()
      .from(lenderProfiles)
      .where(eq(lenderProfiles.userId, userId));
    return profile;
  }

  async getActiveLenderProfiles(): Promise<LenderProfile[]> {
    return await db
      .select()
      .from(lenderProfiles)
      .where(eq(lenderProfiles.isActive, true));
  }

  // Matching operations
  async createMatch(borrowerApplicationId: number, lenderProfileId: number, matchScore: number): Promise<Match> {
    const [match] = await db
      .insert(matches)
      .values({
        borrowerApplicationId,
        lenderProfileId,
        matchScore: matchScore.toString(),
      })
      .returning();
    return match;
  }

  async getMatchesForBorrower(borrowerApplicationId: number): Promise<Match[]> {
    return await db
      .select()
      .from(matches)
      .where(eq(matches.borrowerApplicationId, borrowerApplicationId))
      .orderBy(desc(matches.matchScore));
  }

  async getMatchesForLender(lenderProfileId: number): Promise<Match[]> {
    return await db
      .select()
      .from(matches)
      .where(eq(matches.lenderProfileId, lenderProfileId))
      .orderBy(desc(matches.createdAt));
  }

  // Contact submissions
  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [newSubmission] = await db
      .insert(contactSubmissions)
      .values(submission)
      .returning();
    return newSubmission;
  }

  // File uploads
  async createUploadedFile(file: InsertUploadedFile & { userId: string }): Promise<UploadedFile> {
    const [uploadedFile] = await db
      .insert(uploadedFiles)
      .values(file)
      .returning();
    return uploadedFile;
  }

  async getUserFiles(userId: string): Promise<UploadedFile[]> {
    return await db
      .select()
      .from(uploadedFiles)
      .where(eq(uploadedFiles.userId, userId))
      .orderBy(desc(uploadedFiles.createdAt));
  }

  async getApplicationFiles(applicationId: number): Promise<UploadedFile[]> {
    return await db
      .select()
      .from(uploadedFiles)
      .where(eq(uploadedFiles.applicationId, applicationId))
      .orderBy(desc(uploadedFiles.createdAt));
  }

  async deleteUploadedFile(id: number, userId: string): Promise<void> {
    await db
      .delete(uploadedFiles)
      .where(and(eq(uploadedFiles.id, id), eq(uploadedFiles.userId, userId)));
  }

  // Dashboard stats
  async getDashboardStats(): Promise<{
    totalFunding: string;
    activeLenders: number;
    successfulDeals: number;
    avgProcessingTime: number;
  }> {
    // In a real implementation, these would be calculated from actual data
    const activeLendersResult = await db
      .select()
      .from(lenderProfiles)
      .where(eq(lenderProfiles.isActive, true));

    const successfulMatchesResult = await db
      .select()
      .from(matches)
      .where(eq(matches.status, "closed"));

    return {
      totalFunding: "2800000000", // $2.8B
      activeLenders: activeLendersResult.length,
      successfulDeals: successfulMatchesResult.length,
      avgProcessingTime: 14,
    };
  }
}

export const storage = new DatabaseStorage();
