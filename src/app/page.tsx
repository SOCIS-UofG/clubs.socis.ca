import Link from "next/link";
import { getClubs } from "@/server/clubs";
import { getLinks } from "@/server/siteLinks";
import { can, PERMISSIONS } from "@/server/permissions";
import { getUser } from "@/server/session";
import { ClubRow } from "@/ui/ClubRow";
import { Header } from "@/ui/Header";

export default async function ClubsPage() {
  const [clubs, user, links] = await Promise.all([
    getClubs(),
    getUser(),
    getLinks(),
  ]);
  const isAdmin = can(user, PERMISSIONS.admin);

  return (
    <>
      <Header
        word="CLUBS"
        tools={
          isAdmin ? (
            <Link className="button big" href="/create">
              New club
            </Link>
          ) : (
            <a className="button big" href={links.discord}>
              Start a new one
            </a>
          )
        }
      >
        All run by students. You can join every one of them.
      </Header>
      <section>
        {clubs.map((club) => (
          <ClubRow key={club.id} club={club}>
            {isAdmin && (
              <div className="row actions">
                <Link className="button" href={`/edit/${club.id}`}>
                  Edit
                </Link>
                {club.link && (
                  <a className="button plain" href={club.link}>
                    Open their link
                  </a>
                )}
              </div>
            )}
          </ClubRow>
        ))}
      </section>
    </>
  );
}
