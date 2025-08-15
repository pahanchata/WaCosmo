import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { startTelegramBot } from "./telegram-bot.js";

export async function registerRoutes(app: Express): Promise<Server> {
  // sets up /api/register, /api/login, /api/logout, /api/user
  setupAuth(app);

  // Start Telegram bot
  startTelegramBot();

  const httpServer = createServer(app);

  return httpServer;
}
