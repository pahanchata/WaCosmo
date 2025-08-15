import { users, verificationCodes, type User, type InsertUser, type VerificationCode, type InsertVerificationCode } from "@shared/schema";
import { db } from "./db";
import { eq, and, gt } from "drizzle-orm";
import session from "express-session";
import { Store } from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: Omit<InsertUser, 'confirmPassword' | 'verificationCode'>): Promise<User>;
  createVerificationCode(code: InsertVerificationCode): Promise<VerificationCode>;
  getValidVerificationCode(code: string, telegramUsername: string): Promise<VerificationCode | undefined>;
  getExistingValidCode(telegramUsername: string): Promise<VerificationCode | undefined>;
  getAnyCodeForUser(telegramUsername: string): Promise<VerificationCode | undefined>;
  markVerificationCodeAsUsed(id: string): Promise<void>;
  deactivateUserCodes(telegramUsername: string): Promise<void>;
  sessionStore: Store;
}

export class DatabaseStorage implements IStorage {
  public sessionStore: Store;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: Omit<InsertUser, 'confirmPassword' | 'verificationCode'>): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createVerificationCode(code: InsertVerificationCode): Promise<VerificationCode> {
    const [verificationCode] = await db
      .insert(verificationCodes)
      .values(code)
      .returning();
    return verificationCode;
  }

  async getValidVerificationCode(code: string, telegramUsername: string): Promise<VerificationCode | undefined> {
    // Normalize username - remove @ and convert to lowercase for comparison
    const normalizedInputUsername = telegramUsername.replace('@', '').toLowerCase();
    
    // Get all codes with this code that are not used
    const allCodes = await db
      .select()
      .from(verificationCodes)
      .where(
        and(
          eq(verificationCodes.code, code),
          eq(verificationCodes.isUsed, false)
        )
      );
    
    // Find matching code with case-insensitive username comparison
    const verificationCode = allCodes.find(codeRecord => {
      const dbUsername = codeRecord.telegramUsername.replace('@', '').toLowerCase();
      return dbUsername === normalizedInputUsername;
    });
    
    return verificationCode || undefined;
  }

  async markVerificationCodeAsUsed(id: string): Promise<void> {
    await db
      .update(verificationCodes)
      .set({ isUsed: true })
      .where(eq(verificationCodes.id, id));
  }

  async deactivateUserCodes(telegramUsername: string): Promise<void> {
    await db
      .update(verificationCodes)
      .set({ isUsed: true })
      .where(
        and(
          eq(verificationCodes.telegramUsername, telegramUsername),
          eq(verificationCodes.isUsed, false)
        )
      );
  }

  async getExistingValidCode(telegramUsername: string): Promise<VerificationCode | undefined> {
    // Normalize username - remove @ and convert to lowercase for comparison
    const normalizedInputUsername = telegramUsername.replace('@', '').toLowerCase();
    
    // Get all unused codes
    const allCodes = await db
      .select()
      .from(verificationCodes)
      .where(eq(verificationCodes.isUsed, false))
      .orderBy(verificationCodes.createdAt);
    
    // Find matching code with case-insensitive username comparison
    const verificationCode = allCodes.find(codeRecord => {
      const dbUsername = codeRecord.telegramUsername.replace('@', '').toLowerCase();
      return dbUsername === normalizedInputUsername;
    });
    
    return verificationCode || undefined;
  }

  async getAnyCodeForUser(telegramUsername: string): Promise<VerificationCode | undefined> {
    // Normalize username - remove @ and convert to lowercase for comparison
    const normalizedInputUsername = telegramUsername.replace('@', '').toLowerCase();
    
    // Get ALL codes for this user (used or unused)
    const allCodes = await db
      .select()
      .from(verificationCodes)
      .orderBy(verificationCodes.createdAt);
    
    // Find matching code with case-insensitive username comparison
    const verificationCode = allCodes.find(codeRecord => {
      const dbUsername = codeRecord.telegramUsername.replace('@', '').toLowerCase();
      return dbUsername === normalizedInputUsername;
    });
    
    
    return verificationCode || undefined;
  }
}

export const storage = new DatabaseStorage();
