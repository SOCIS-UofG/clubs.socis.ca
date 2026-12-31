import { type Metadata } from "next";
import Link from "next/link";
import { db } from "@/server/db";
import { getLinks } from "@/server/siteLinks";
import { can, PERMISSIONS } from "@/server/permissions";
import { getUser } from "@/server/session";
import { Header } from "@/ui/Header";
import { readPicture } from "@/ui/picture";
import { PictureView } from "@/ui/PictureView";

export const metadata: Metadata = { title: { absolute: "Projects | SOCIS" } };

export default async function ProjectsPage() {
  const [projects, user, links] = await Promise.all([
    db.initiative.findMany({ orderBy: { createdAt: "asc" } }),
    getUser(),
    getLinks(),
  ]);
  const isAdmin = can(user, PERMISSIONS.admin);

  return (
    <>
      <Header
        word="PROJECTS"
        tools={
          isAdmin ? (
            <Link className="button big" href="/projects/create">
              New project
            </Link>
          ) : (
            <a className="button big" href={links.discord}>
              Pitch an idea
            </a>
          )
        }
      >
        {"Things we're building and running. You can help with any of them."}
      </Header>
      {projects.map(({ id, name, description, image }) => (
        <section key={id} className="halves project">
          <div className="photo">
            <PictureView picture={readPicture(image, id)} />
          </div>
          <div className="details">
            <h2>{name}</h2>
            <p>{description}</p>
            {isAdmin && (
              <Link className="button" href={`/projects/edit/${id}`}>
                Edit
              </Link>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
