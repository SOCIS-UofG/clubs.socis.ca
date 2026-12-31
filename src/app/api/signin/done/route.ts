import { finishSignIn } from "@/server/signIn";

export function GET(request: Request): Promise<never> {
  return finishSignIn("clubs", request);
}
