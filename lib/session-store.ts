"use client";

import { persistentAtom } from "@nanostores/persistent";

export const $session = persistentAtom<string | undefined>(
  "session",
  undefined,
  {
    encode: JSON.stringify,
    decode: JSON.parse,
  },
);

export function clearSession() {
  $session.set(undefined);
}
