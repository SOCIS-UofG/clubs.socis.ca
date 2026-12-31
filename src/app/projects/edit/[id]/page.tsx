import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { updateProject, deleteProject } from "@/server/projectActions";
import { db } from "@/server/db";
import { can, PERMISSIONS } from "@/server/permissions";
import { getProjectFields } from "@/server/schemas";
import { getUser } from "@/server/session";
import { Editor } from "@/ui/forms/Editor";
import { NotAllowed, SignInFirst } from "@/ui/notices";
import { readPicture } from "@/ui/picture";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUser();

  if (!user) {
    return <SignInFirst site="clubs" />;
  }

  if (!can(user, PERMISSIONS.admin)) {
    return <NotAllowed />;
  }

  const project = await db.initiative.findUnique({ where: { id } });

  if (!project) {
    notFound();
  }

  return (
    <Editor
      title="Edit project"
      submitLabel="Save it"
      cancelHref="/projects"
      fields={getProjectFields(project)}
      picture={readPicture(project.image, id)}
      onSave={updateProject.bind(null, id)}
      onDelete={deleteProject.bind(null, id)}
    />
  );
}
