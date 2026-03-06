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
  const id = await res.text();
  return id;
}
