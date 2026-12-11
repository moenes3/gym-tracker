import * as Crypto from 'expo-crypto';

/**
 * New row id. UUIDs (not auto-increment numbers) let rows be created offline on
 * several devices and synced later without id collisions.
 */
export function newId(): string {
  return Crypto.randomUUID();
}

/** Current time as an ISO 8601 string, the format every timestamp column uses. */
export function nowIso(): string {
  return new Date().toISOString();
}
