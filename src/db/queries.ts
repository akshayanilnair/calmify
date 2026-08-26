import { db } from './index.ts';
import { moodEntries, journalEntries, activities, users } from './schema.ts';
import { eq, desc } from 'drizzle-orm';
import { getOrCreateUser } from './users.ts';

export async function addMoodEntry(uid: string, mood: string, intensity: number, emotion: string, notes: string) {
  const user = await db.select().from(users).where(eq(users.uid, uid)).then(r => r[0]);
  if (!user) throw new Error("User not found");

  const result = await db.insert(moodEntries).values({
    userId: user.id,
    mood,
    intensity,
    emotion,
    notes,
  }).returning();

  return result[0];
}

export async function getMoodEntries(uid: string) {
  const user = await db.select().from(users).where(eq(users.uid, uid)).then(r => r[0]);
  if (!user) return [];

  return db.select().from(moodEntries).where(eq(moodEntries.userId, user.id)).orderBy(desc(moodEntries.createdAt));
}

export async function addJournalEntry(uid: string, content: string, aiReflection: string) {
  const user = await db.select().from(users).where(eq(users.uid, uid)).then(r => r[0]);
  if (!user) throw new Error("User not found");

  const result = await db.insert(journalEntries).values({
    userId: user.id,
    content,
    aiReflection,
  }).returning();
  return result[0];
}

export async function getJournalEntries(uid: string) {
  const user = await db.select().from(users).where(eq(users.uid, uid)).then(r => r[0]);
  if (!user) return [];

  return db.select().from(journalEntries).where(eq(journalEntries.userId, user.id)).orderBy(desc(journalEntries.createdAt));
}

export async function addActivity(uid: string, type: string, title: string, durationMinutes: number) {
  const user = await db.select().from(users).where(eq(users.uid, uid)).then(r => r[0]);
  if (!user) throw new Error("User not found");

  const result = await db.insert(activities).values({
    userId: user.id,
    type,
    title,
    durationMinutes,
  }).returning();
  return result[0];
}

export async function getActivities(uid: string) {
  const user = await db.select().from(users).where(eq(users.uid, uid)).then(r => r[0]);
  if (!user) return [];

  return db.select().from(activities).where(eq(activities.userId, user.id)).orderBy(desc(activities.createdAt));
}
