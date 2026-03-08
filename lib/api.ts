import { paths } from "@/lib/api-schema";
import { $session } from "@/lib/session-store";
import createClient from "openapi-fetch";

export const api = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_URL!,
  headers: { "x-access-token": $session.get() },
});
