import { startSignIn } from "@/server/signIn";

export function GET(request: Request): Promise<never> {
  return startSignIn("clubs", request);
}
