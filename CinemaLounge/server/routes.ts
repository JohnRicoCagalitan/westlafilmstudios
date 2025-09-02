import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertTourBookingSchema, 
  insertContactSubmissionSchema,
  memberCheckInSchema 
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Tour booking endpoint
  app.post("/api/tour-bookings", async (req, res) => {
    try {
      const bookingData = insertTourBookingSchema.parse(req.body);
      const booking = await storage.createTourBooking(bookingData);
      res.json({ success: true, booking });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid booking data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to create booking" 
        });
      }
    }
  });

  // Get tour bookings endpoint
  app.get("/api/tour-bookings", async (req, res) => {
    try {
      const bookings = await storage.getTourBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch bookings" 
      });
    }
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(contactData);
      res.json({ success: true, submission });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Invalid contact data", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to submit contact form" 
        });
      }
    }
  });

  // Member check-in endpoint
  app.post("/api/member-checkin", async (req, res) => {
    try {
      const checkInData = memberCheckInSchema.parse(req.body);
      const member = await storage.updateMemberCheckIn(checkInData.email);
      
      if (!member) {
        res.status(404).json({ 
          success: false, 
          message: "Member not found. Please check your email address." 
        });
        return;
      }

      res.json({ 
        success: true, 
        message: `Welcome back, ${member.firstName}! Check-in successful.`,
        member: {
          firstName: member.firstName,
          lastName: member.lastName,
          membershipType: member.membershipType,
          checkInCount: member.checkInCount
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Please provide a valid email address", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Check-in failed. Please try again." 
        });
      }
    }
  });

  // Get available tour times endpoint
  app.get("/api/available-times/:date", async (req, res) => {
    try {
      const { date } = req.params;
      
      // For demo purposes, return fixed available times
      // In a real app, this would check existing bookings
      const availableTimes = [
        "1:00 PM",
        "2:00 PM", 
        "3:00 PM",
        "4:00 PM",
        "5:00 PM",
        "6:00 PM",
        "7:00 PM"
      ];

      res.json(availableTimes);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch available times" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
