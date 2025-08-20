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

// Configure multer for file uploads (store in memory)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow common document and image types
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'image/jpeg',
      'image/png',
      'image/gif',
      'text/plain',
      'text/csv'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Please upload PDF, Word, Excel, image, or text files.'));
    }
  },
});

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

  // Role-based dashboard API endpoints (demo data - no auth required for demonstration)
  app.get('/api/admin/system-stats', (req, res) => {
    res.json({
      totalUsers: 2847,
      systemUptime: 99.9,
      activeDeals: 1247
    });
  });

  app.get('/api/admin/user-stats', (req, res) => {
    res.json({
      totalUsers: 2847,
      newThisMonth: 312,
      activeToday: 1247
    });
  });

  app.get('/api/lender/borrower-pipeline', (req, res) => {
    res.json([
      { id: 1, businessName: 'Metro Shopping Center', amount: '$8.5M', status: 'new', ltv: 75 },
      { id: 2, businessName: 'Industrial Warehouse', amount: '$12.2M', status: 'new', ltv: 70 }
    ]);
  });

  app.get('/api/borrower/matches', (req, res) => {
    res.json([
      { id: 1, lenderName: 'First National Bank', matchScore: 92, offer: 'pending' },
      { id: 2, lenderName: 'Capital Partners', matchScore: 87, offer: 'pending' },
      { id: 3, lenderName: 'Metro Credit Union', matchScore: 73, offer: 'pending' }
    ]);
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

  // File upload routes
  app.post('/api/files/upload', isAuthenticated, upload.single('file'), async (req: any, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const userId = req.user.claims.sub;
      const { category = 'financial_document', applicationId } = req.body;

      // Upload to Box.com
      const boxResult = await boxService.uploadFile(
        userId,
        req.file.originalname,
        req.file.buffer,
        category
      );

      // Save file info to database
      const uploadedFile = await storage.createUploadedFile({
        userId,
        boxFileId: boxResult.id,
        fileName: boxResult.name,
        fileSize: boxResult.size,
        fileType: req.file.mimetype,
        category,
        downloadUrl: boxResult.downloadUrl,
        sharedLink: boxResult.sharedLink,
        applicationId: applicationId ? parseInt(applicationId) : null,
      });

      res.json(uploadedFile);
    } catch (error) {
      console.error('Error uploading file:', error);
      res.status(500).json({ message: 'Failed to upload file' });
    }
  });

  app.get('/api/files/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const files = await storage.getUserFiles(userId);
      res.json(files);
    } catch (error) {
      console.error('Error fetching user files:', error);
      res.status(500).json({ message: 'Failed to fetch files' });
    }
  });

  app.get('/api/files/application/:applicationId', isAuthenticated, async (req: any, res) => {
    try {
      const applicationId = parseInt(req.params.applicationId);
      const files = await storage.getApplicationFiles(applicationId);
      res.json(files);
    } catch (error) {
      console.error('Error fetching application files:', error);
      res.status(500).json({ message: 'Failed to fetch application files' });
    }
  });

  app.delete('/api/files/:fileId', isAuthenticated, async (req: any, res) => {
    try {
      const fileId = parseInt(req.params.fileId);
      const userId = req.user.claims.sub;

      // Get file info first to get Box file ID
      const files = await storage.getUserFiles(userId);
      const file = files.find(f => f.id === fileId);
      
      if (!file) {
        return res.status(404).json({ message: 'File not found' });
      }

      // Delete from Box.com
      try {
        await boxService.deleteFile(file.boxFileId);
      } catch (boxError) {
        console.error('Error deleting from Box:', boxError);
        // Continue with database deletion even if Box deletion fails
      }

      // Delete from database
      await storage.deleteUploadedFile(fileId, userId);

      res.json({ message: 'File deleted successfully' });
    } catch (error) {
      console.error('Error deleting file:', error);
      res.status(500).json({ message: 'Failed to delete file' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
