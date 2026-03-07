import { $session } from "@/lib/session-store";

export async function getUsername(id: string) {
  const res = await fetch(
    new URL(`getUsername/${id}`, process.env.NEXT_PUBLIC_API_URL!),
  );
  const username = await res.text();
  return username;
}

export async function getId(username: string) {
  const res = await fetch(
    new URL(`getId/${username}`, process.env.NEXT_PUBLIC_API_URL!),
  );
  if (!res.ok) throw res.status;
  const id = await res.text();
  return id;
}

export async function viewMessages(
  from: string,
): Promise<Message[] | undefined> {
  const sess = $session.get();
  if (sess === undefined) return;

  const res = await fetch(
    new URL(`viewMessages/${from}`, process.env.NEXT_PUBLIC_API_URL!),
    {
      headers: { "x-access-token": sess },
    },
  );

  const json = await res.json();

  return json;
}
