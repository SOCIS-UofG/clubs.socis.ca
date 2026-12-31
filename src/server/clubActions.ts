"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { type Result } from "@/ui/forms/useAction";
import { db } from "./db";
import { getFirstError, GONE, NOT_ALLOWED } from "./forms";
import { PERMISSIONS } from "./permissions";
import { clubSchema } from "./schemas";
import { getUserWho } from "./session";

const idSchema = z.string().min(1);

/** The new design doesn't show a picture for clubs, but the database wants something. */
const NO_IMAGE = "";

function showClubs(): never {
  revalidatePath("/", "layout");
  redirect("/");
}

export async function createClub(form: FormData): Promise<Result> {
  if (!(await getUserWho(PERMISSIONS.admin))) {
    return NOT_ALLOWED;
  }

  const parsed = clubSchema.safeParse(Object.fromEntries(form));

  if (!parsed.success) {
    return getFirstError(parsed.error);
  }

  await db.club.create({ data: { ...parsed.data, image: NO_IMAGE } });
  showClubs();
}

export async function updateClub(
  rawId: string,
  form: FormData,
): Promise<Result> {
  if (!(await getUserWho(PERMISSIONS.admin))) {
    return NOT_ALLOWED;
  }

  const id = idSchema.parse(rawId);
  const parsed = clubSchema.safeParse(Object.fromEntries(form));

  if (!parsed.success) {
    return getFirstError(parsed.error);
  }

  const { count } = await db.club.updateMany({
    where: { id },
    data: parsed.data,
  });

  if (count === 0) {
    return GONE;
  }

  showClubs();
}

export async function deleteClub(rawId: string): Promise<Result> {
  if (!(await getUserWho(PERMISSIONS.admin))) {
    return NOT_ALLOWED;
  }

  const { count } = await db.club.deleteMany({
    where: { id: idSchema.parse(rawId) },
  });

  if (count === 0) {
    return GONE;
  }

  showClubs();
}
