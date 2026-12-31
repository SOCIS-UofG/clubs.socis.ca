import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { updateClub, deleteClub } from "@/server/clubActions";
import { db } from "@/server/db";
import { can, PERMISSIONS } from "@/server/permissions";
import { getClubFields } from "@/server/schemas";
import { getUser } from "@/server/session";
import { Editor } from "@/ui/forms/Editor";
import { NotAllowed, SignInFirst } from "@/ui/notices";

export const metadata: Metadata = { title: "Edit club" };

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

  const club = await db.club.findUnique({ where: { id } });

  if (!club) {
    notFound();
  }

  return (
    <Editor
      title="Edit club"
      submitLabel="Save it"
      cancelHref="/"
      fields={getClubFields(club)}
      onSave={updateClub.bind(null, id)}
      onDelete={deleteClub.bind(null, id)}
    />
  );
}
