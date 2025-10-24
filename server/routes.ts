import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all creators
  app.get("/api/creators", async (req, res) => {
    try {
      const creators = await storage.getAllCreators();
      res.json(creators);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch creators" });
    }
  });

  // Get creator by ID
  app.get("/api/creators/:id", async (req, res) => {
    try {
      const creator = await storage.getCreatorById(req.params.id);
      if (!creator) {
        return res.status(404).json({ error: "Creator not found" });
      }
      res.json(creator);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch creator" });
    }
  });

  // Get creators by category
  app.get("/api/creators/category/:category", async (req, res) => {
    try {
      const creators = await storage.getCreatorsByCategory(req.params.category);
      res.json(creators);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch creators by category" });
    }
  });

  // Get creators by type
  app.get("/api/creators/type/:type", async (req, res) => {
    try {
      const creators = await storage.getCreatorsByType(req.params.type);
      res.json(creators);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch creators by type" });
    }
  });

  // Get global metrics
  app.get("/api/global-metrics", async (req, res) => {
    try {
      const metrics = await storage.getAllGlobalMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch global metrics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
