// SPDX-License-Identifier: AGPL-3.0-or-later
// SPDX-FileCopyrightText: 2024-2026 William Faircloth and astro-nano contributors
export type PgpKey = {
  fingerprint: string;
  created: string;
  expires?: string;
  status: "current" | "expired" | "revoked";
  note?: string;
  email?: string;
  signingSubkey?: string;
  encryptionSubkey?: string;
};

// Newest first. Armored public keys live at /pgp/<FINGERPRINT>.asc (public/pgp/)
// and are never deleted: when a key expires or is replaced, flip its status here
// instead, so signatures made while it was valid stay verifiable.
// The current key is also served at the stable URL /pgp/willfaircloth.asc.
export const PGP_KEYS: PgpKey[] = [
  {
    fingerprint: "9788537D8720C6768B1F903601D3E754C573B510",
    created: "2026-12-13",
    expires: "2030-12-13",
    status: "current",
    email: "will@willuhmjs.com",
    signingSubkey: "961FA1862A8625FF21F5F28B4987466C4E559A18",
    encryptionSubkey: "7150A8E617AD048DA96E86E95F794A9C45D296D6",
  },
];
