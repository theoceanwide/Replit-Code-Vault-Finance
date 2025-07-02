import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { boxService } from "./boxService";
import multer from "multer";
import { insertUploadedFileSchema } from "@shared/schema";
import { 
  insertBorrowerApplicationSchema, 
  insertLenderProfileSchema,
  insertContactSubmissionSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Borrower application routes
  app.post('/api/borrower-applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertBorrowerApplicationSchema.parse(req.body);
      
      const application = await storage.createBorrowerApplication({
        ...validatedData,
        userId,
      });
      
      res.json(application);
    } catch (error) {
      console.error("Error creating borrower application:", error);
      res.status(400).json({ message: "Failed to create application" });
    }
  });

  app.get('/api/borrower-applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const applications = await storage.getBorrowerApplicationsByUser(userId);
      res.json(applications);
    } catch (error) {
      console.error("Error fetching borrower applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.get('/api/borrower-applications/:id/matches', isAuthenticated, async (req: any, res) => {
    try {
      const applicationId = parseInt(req.params.id);
      const matches = await storage.getMatchesForBorrower(applicationId);
      res.json(matches);
    } catch (error) {
      console.error("Error fetching matches:", error);
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  // Lender profile routes
  app.post('/api/lender-profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertLenderProfileSchema.parse(req.body);
      
      const profile = await storage.createLenderProfile({
        ...validatedData,
        userId,
      });
      
      res.json(profile);
    } catch (error) {
      console.error("Error creating lender profile:", error);
      res.status(400).json({ message: "Failed to create lender profile" });
    }
  });

  app.get('/api/lender-profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const profile = await storage.getLenderProfileByUser(userId);
      res.json(profile);
    } catch (error) {
      console.error("Error fetching lender profile:", error);
      res.status(500).json({ message: "Failed to fetch lender profile" });
    }
  });

  // Contact form route (public)
  app.post('/api/contact', async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.json({ message: "Contact form submitted successfully" });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      res.status(400).json({ message: "Failed to submit contact form" });
    }
  });

  // Dashboard stats (public for homepage)
  app.get('/api/dashboard-stats', async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // User profile update
  app.patch('/api/user/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { userType, companyName, phone } = req.body;
      
      const updatedUser = await storage.upsertUser({
        id: userId,
        userType,
        companyName,
        phone,
      });
      
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user profile:", error);
      res.status(400).json({ message: "Failed to update profile" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
