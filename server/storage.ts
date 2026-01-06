import { db } from "./db";
import { subscribers, accessRequests, type InsertSubscriber, type Subscriber, type InsertAccessRequest, type AccessRequest } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
  getSubscriberByEmail(email: string): Promise<Subscriber | undefined>;
  createAccessRequest(request: InsertAccessRequest): Promise<AccessRequest>;
}

export class DatabaseStorage implements IStorage {
  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    const [subscriber] = await db
      .insert(subscribers)
      .values(insertSubscriber)
      .returning();
    return subscriber;
  }

  async getSubscriberByEmail(email: string): Promise<Subscriber | undefined> {
    const [subscriber] = await db
      .select()
      .from(subscribers)
      .where(eq(subscribers.email, email));
    return subscriber;
  }

  async createAccessRequest(insertRequest: InsertAccessRequest): Promise<AccessRequest> {
    const [accessRequest] = await db
      .insert(accessRequests)
      .values(insertRequest)
      .returning();
    return accessRequest;
  }
}

export const storage = new DatabaseStorage();
