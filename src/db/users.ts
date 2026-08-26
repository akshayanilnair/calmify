import { db } from './index.ts';
import { users } from './schema.ts';
import { eq } from 'drizzle-orm';

export async function getOrCreateUser(uid: string, email: string, name?: string, photoUrl?: string) {
  const result = await db.insert(users)
    .values({
      uid,
      email,
      name,
      photoUrl,
    })
    .onConflictDoUpdate({
      target: users.uid,
      set: {
        email,
        name,
        photoUrl,
        lastActive: new Date(),
      },
    })
    .returning();

  return result[0];
}

export async function getUserProfile(uid: string) {
  const result = await db.select().from(users).where(eq(users.uid, uid));
  return result[0];
}

export async function updateCalmPoints(uid: string, pointsToAdd: number) {
  const user = await getUserProfile(uid);
  if (!user) return null;
  const result = await db.update(users)
    .set({ calmPoints: (user.calmPoints || 0) + pointsToAdd })
    .where(eq(users.uid, uid))
    .returning();
  return result[0];
}
