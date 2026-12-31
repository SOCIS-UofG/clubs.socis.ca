import { type Metadata } from "next";
import { createClub } from "@/server/clubActions";
import { can, PERMISSIONS } from "@/server/permissions";
import { getClubFields } from "@/server/schemas";
import { getUser } from "@/server/session";
import { Editor } from "@/ui/forms/Editor";
import { NotAllowed, SignInFirst } from "@/ui/notices";

export const metadata: Metadata = { title: "New club" };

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
      title="New club"
      submitLabel="Add it"
      cancelHref="/"
      fields={getClubFields()}
      onSave={createClub}
    />
  );
}
