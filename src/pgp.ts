export type PgpKey = {
  fingerprint: string;
  created: string;
  expires?: string;
  status: "current" | "expired" | "revoked";
  note?: string;
  signingSubkey?: string;
  encryptionSubkey?: string;
};

// Newest first. Armored public keys live at /pgp/<FINGERPRINT>.asc (public/pgp/)
// and are never deleted: when a key expires or is replaced, flip its status here
// instead, so signatures made while it was valid stay verifiable.
// The current key is also served at the stable URL /pgp/willfaircloth.asc.
export const PGP_KEYS: PgpKey[] = [
  {
    fingerprint: "81A7D139245F652702465277C10DC6913312D07C",
    created: "2026-12-12",
    expires: "2030-12-11",
    status: "current",
    signingSubkey: "18CC4CC822EA4B2AD605FAFC7D9E7D893351F960",
    encryptionSubkey: "37C558C88420FF2F7896820920C176653355E553",
  },
];
