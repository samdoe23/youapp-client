"use client";

import { persistentAtom } from "@nanostores/persistent";

export const $session = persistentAtom<string | undefined>(
  "session",
  undefined,
);

export const $username = persistentAtom<string | undefined>(
  "username",
  undefined,
);

export function clearSession() {
  $session.set(undefined);
  $username.set(undefined);
}
