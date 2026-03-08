import { paths } from "@/lib/api-schema";
import { $session } from "@/lib/session-store";
import createClient from "openapi-fetch";

export const api = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_URL!,
});

api.use({
  onRequest: ({ request }) => {
    const sess = $session.get();
    if (sess) request.headers.append("x-access-token", sess);
  },
});
