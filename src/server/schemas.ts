import { z } from "zod";
import { type EditorField } from "@/ui/forms/Editor";
import { toWebLink } from "@/ui/links";

const LIMITS = { name: 50, description: 300, linktree: 100 } as const;

const nameSchema = z
  .string()
  .trim()
  .min(1, "It needs a name.")
  .max(LIMITS.name, "The name's too long.");

const descriptionSchema = z
  .string()
  .trim()
  .min(1, "Say what it is.")
  .max(LIMITS.description, "The description's too long.");

export const projectSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
});

export const clubSchema = z.object({
  name: nameSchema,
  description: descriptionSchema,
  linktree: z
    .string()
    .trim()
    .max(LIMITS.linktree, "The link's too long.")
    .refine(
      (text) => text === "" || toWebLink(text) !== null,
      "That link doesn't work.",
    )
    .transform((text) => toWebLink(text) ?? ""),
});

export function getProjectFields(project?: {
  name: string;
  description: string;
}): EditorField[] {
  return [
    {
      name: "name",
      label: "Name",
      value: project?.name ?? "",
      hint: "Makerspace",
      maxLength: LIMITS.name,
      isRequired: true,
    },
    {
      name: "description",
      label: "What is it?",
      value: project?.description ?? "",
      hint: "3D printers, tools and a big table.",
      maxLength: LIMITS.description,
      isLong: true,
      isRequired: true,
    },
  ];
}

export function getClubFields(club?: {
  name: string;
  description: string;
  linktree: string;
}): EditorField[] {
  return [
    {
      name: "name",
      label: "Name, with the short one in brackets",
      value: club?.name ?? "",
      hint: "Guelph Coding Community (GCC)",
      maxLength: LIMITS.name,
      isRequired: true,
    },
    {
      name: "description",
      label: "What do they do?",
      value: club?.description ?? "",
      hint: "Weekly workshops and side projects.",
      maxLength: LIMITS.description,
      isLong: true,
      isRequired: true,
    },
    {
      name: "linktree",
      label: "Their link",
      value: club?.linktree ?? "",
      hint: "linktr.ee/socis",
      maxLength: LIMITS.linktree,
    },
  ];
}
