import { 
  type User, 
  type InsertUser,
  type Member,
  type InsertMember,
  type TourBooking,
  type InsertTourBooking,
  type ContactSubmission,
  type InsertContactSubmission,
  type MemberCheckIn
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getMember(id: string): Promise<Member | undefined>;
  getMemberByEmail(email: string): Promise<Member | undefined>;
  createMember(member: InsertMember): Promise<Member>;
  updateMemberCheckIn(email: string): Promise<Member | undefined>;
  
  createTourBooking(booking: InsertTourBooking): Promise<TourBooking>;
  getTourBookings(): Promise<TourBooking[]>;
  
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private members: Map<string, Member>;
  private tourBookings: Map<string, TourBooking>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.users = new Map();
    this.members = new Map();
    this.tourBookings = new Map();
    this.contactSubmissions = new Map();
    
    // Add some sample members for demo
    this.createSampleData();
  }

  private async createSampleData() {
    const sampleMember: InsertMember = {
      email: "demo@westlafilmstudios.com",
      firstName: "Demo",
      lastName: "User",
      phone: "(310) 555-0123",
      membershipType: "Professional",
      isActive: true,
      checkInCount: "5"
    };
    await this.createMember(sampleMember);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMember(id: string): Promise<Member | undefined> {
    return this.members.get(id);
  }

  async getMemberByEmail(email: string): Promise<Member | undefined> {
    return Array.from(this.members.values()).find(
      (member) => member.email === email,
    );
  }

  async createMember(insertMember: InsertMember): Promise<Member> {
    const id = randomUUID();
    const member: Member = { 
      ...insertMember,
      phone: insertMember.phone || null,
      isActive: insertMember.isActive ?? true,
      checkInCount: insertMember.checkInCount || "0",
      id,
      createdAt: new Date(),
      lastCheckIn: null
    };
    this.members.set(id, member);
    return member;
  }

  async updateMemberCheckIn(email: string): Promise<Member | undefined> {
    const member = await this.getMemberByEmail(email);
    if (!member) return undefined;

    const updatedMember: Member = {
      ...member,
      lastCheckIn: new Date(),
      checkInCount: (parseInt(member.checkInCount || "0") + 1).toString()
    };
    
    this.members.set(member.id, updatedMember);
    return updatedMember;
  }

  async createTourBooking(insertBooking: InsertTourBooking): Promise<TourBooking> {
    const id = randomUUID();
    const booking: TourBooking = { 
      ...insertBooking,
      phone: insertBooking.phone || null,
      id,
      status: "confirmed",
      createdAt: new Date()
    };
    this.tourBookings.set(id, booking);
    return booking;
  }

  async getTourBookings(): Promise<TourBooking[]> {
    return Array.from(this.tourBookings.values());
  }

  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = { 
      ...insertSubmission,
      phone: insertSubmission.phone || null,
      message: insertSubmission.message || null,
      emailUpdates: insertSubmission.emailUpdates || false,
      id,
      createdAt: new Date()
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
