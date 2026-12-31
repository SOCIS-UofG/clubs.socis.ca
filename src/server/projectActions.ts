"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { type Result } from "@/ui/forms/useAction";
import { toArtImage } from "@/ui/picture";
import { db } from "./db";
import { catchUploadErrors, getFirstError, GONE, NOT_ALLOWED } from "./forms";
import { PERMISSIONS } from "./permissions";
import { deleteUpload, replacePicture } from "./photos";
import { projectSchema } from "./schemas";
import { getUserWho } from "./session";

const idSchema = z.string().min(1);
const DEFAULT_IMAGE = toArtImage(0);

function showProjects(): never {
  revalidatePath("/", "layout");
  redirect("/projects");
}

export async function createProject(form: FormData): Promise<Result> {
  if (!(await getUserWho(PERMISSIONS.admin))) {
    return NOT_ALLOWED;
  }

  const parsed = projectSchema.safeParse(Object.fromEntries(form));

  if (!parsed.success) {
    return getFirstError(parsed.error);
  }

  const result = await catchUploadErrors(() =>
    replacePicture(form, DEFAULT_IMAGE, (image) =>
      db.initiative.create({ data: { ...parsed.data, image } }),
    ),
  );

  if (result.error) {
    return result;
  }

  showProjects();
}

export async function updateProject(
  rawId: string,
  form: FormData,
): Promise<Result> {
  if (!(await getUserWho(PERMISSIONS.admin))) {
    return NOT_ALLOWED;
  }

  const id = idSchema.parse(rawId);
  const parsed = projectSchema.safeParse(Object.fromEntries(form));

  if (!parsed.success) {
    return getFirstError(parsed.error);
  }

  const project = await db.initiative.findUnique({ where: { id } });

  if (!project) {
    return GONE;
  }

  const result = await catchUploadErrors(() =>
    replacePicture(form, project.image, (image) =>
      db.initiative.update({ where: { id }, data: { ...parsed.data, image } }),
    ),
  );

  if (result.error) {
    return result;
  }

  showProjects();
}

export async function deleteProject(rawId: string): Promise<Result> {
  if (!(await getUserWho(PERMISSIONS.admin))) {
    return NOT_ALLOWED;
  }

  const id = idSchema.parse(rawId);
  const project = await db.initiative.findUnique({ where: { id } });

  if (!project) {
    return GONE;
  }

  await db.initiative.delete({ where: { id } });
  await deleteUpload(project.image);
  showProjects();
}
