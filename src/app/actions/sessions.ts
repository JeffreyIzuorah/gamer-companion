"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MAX_NOTES_LENGTH, MAX_TITLE_LENGTH } from "@/lib/limits";
import { isValidTimeZone } from "@/lib/time";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Mood } from "../../generated/prisma";

export type StartSessionState = { error?: string };

const MOODS: readonly Mood[] = [
  "HAPPY",
  "NEUTRAL",
  "FRUSTRATED",
  "EXCITED",
  "FOCUSED",
  "TIRED",
];

class ActiveSessionError extends Error {}

async function requireUserId(): Promise<string> {
  const session = await auth();
  if (!session?.user?.id) redirect("/auth/signin");
  return session.user.id;
}

export async function startSessionAction(
  _prev: StartSessionState,
  formData: FormData
): Promise<StartSessionState> {
  const userId = await requireUserId();

  const gameTitle = String(formData.get("gameTitle") ?? "")
    .trim()
    .replace(/\s+/g, " ");
  const notes = String(formData.get("notes") ?? "").trim() || null;
  const rawMood = String(formData.get("mood") ?? "").trim().toUpperCase();
  const mood = (MOODS as readonly string[]).includes(rawMood)
    ? (rawMood as Mood)
    : null;
  const timeZone = String(formData.get("timeZone") ?? "");

  if (!gameTitle) return { error: "Enter the game you're playing." };
  if (gameTitle.length > MAX_TITLE_LENGTH)
    return { error: `Game title must be ${MAX_TITLE_LENGTH} characters or fewer.` };
  if (notes && notes.length > MAX_NOTES_LENGTH)
    return { error: `Notes must be ${MAX_NOTES_LENGTH} characters or fewer.` };

  try {
    await prisma.$transaction(async (tx) => {
      // Serialise starts per user so a double submit can't create two active sessions.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${userId}))`;

      const active = await tx.gameSession.findFirst({
        where: { userId, endedAt: null },
        select: { id: true },
      });
      if (active) throw new ActiveSessionError();

      const game =
        (await tx.game.findFirst({
          where: { title: { equals: gameTitle, mode: "insensitive" } },
          select: { id: true },
        })) ?? (await tx.game.create({ data: { title: gameTitle } }));

      await tx.gameSession.create({
        data: { userId, gameId: game.id, notes, mood },
      });

      // Remember the browser's time zone so days and times match the user's clock.
      if (isValidTimeZone(timeZone)) {
        await tx.userPreference.upsert({
          where: { userId },
          update: { timezone: timeZone },
          create: { userId, timezone: timeZone },
        });
      }
    });
  } catch (error) {
    if (error instanceof ActiveSessionError) {
      return { error: "You already have an active session. End it first." };
    }
    console.error("startSessionAction failed", error);
    return { error: "Couldn't start the session. Please try again." };
  }

  revalidatePath("/dashboard");
  return {};
}

export async function endSessionAction(formData: FormData): Promise<void> {
  const userId = await requireUserId();
  const id = String(formData.get("id") ?? "");

  // updateMany scoped to the owner and to active sessions: ending twice is a no-op.
  await prisma.gameSession.updateMany({
    where: { id, userId, endedAt: null },
    data: { endedAt: new Date() },
  });

  revalidatePath("/dashboard");
}

export async function deleteSessionAction(formData: FormData): Promise<void> {
  const userId = await requireUserId();
  const id = String(formData.get("id") ?? "");

  await prisma.gameSession.deleteMany({ where: { id, userId } });

  revalidatePath("/dashboard");
}
