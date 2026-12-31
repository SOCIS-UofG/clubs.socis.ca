import { type Metadata } from "next";
import { createProject } from "@/server/projectActions";
import { can, PERMISSIONS } from "@/server/permissions";
import { getProjectFields } from "@/server/schemas";
import { getUser } from "@/server/session";
import { Editor } from "@/ui/forms/Editor";
import { NotAllowed, SignInFirst } from "@/ui/notices";

export const metadata: Metadata = { title: "New project" };

export default async function CreatePage() {
  const user = await getUser();

  if (!user) {
    return <SignInFirst site="clubs" />;
  }

  if (!can(user, PERMISSIONS.admin)) {
    return <NotAllowed />;
  }

  return (
    <Editor
      title="New project"
      submitLabel="Add it"
      cancelHref="/projects"
      fields={getProjectFields()}
      picture={{ art: 0 }}
      onSave={createProject}
    />
  );
}
