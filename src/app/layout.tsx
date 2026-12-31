import { type Metadata, type Viewport } from "next";
import { type ReactNode } from "react";
import { getUser } from "@/server/session";
import { Shell } from "@/ui/Shell";
import { SITES } from "@/ui/sites";

export const dynamic = "force-dynamic";

export const viewport: Viewport = { themeColor: "#0b0b0c" };

export const metadata: Metadata = {
  metadataBase: new URL(SITES.clubs),
  title: { default: "Clubs | SOCIS", template: "%s | SOCIS" },
  description:
    "The clubs and projects SOCIS supports at the University of Guelph.",
  openGraph: { siteName: "SOCIS", type: "website" },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getUser();

  return (
    <Shell site="clubs" isSignedIn={user !== null}>
      {children}
    </Shell>
  );
}
