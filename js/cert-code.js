/* ============================================================
   DUKE HAND VOLUNTEER GUIDEBOOK — Certificate Verification Code
   Shared by certificate.html and verify.html.

   The code is a short hash of: the volunteer's name, the completion date,
   and the four module scores. Anyone can recompute it on verify.html.

   IMPORTANT: this only deters casual edits (for example, someone changing
   a score or name on a saved image or PDF). It is NOT tamper-proof.
   This script is public, so a determined person can read it and generate a
   valid code for any name, date and scores. Treat a matching code as a
   sanity check, not as proof.
   ============================================================ */

(function (global) {
  const CODE_VERSION = 'duke-hand-cert-v1';
  // Crockford base32: no I, L, O or U, so codes are easy to read aloud.
  const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

  /** Case, accents-as-typed and spacing differences should not change the code. */
  function normalizeName(name) {
    return String(name || '').normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  // cyrb53: small, fast, non-cryptographic 53-bit string hash (public domain).
  function cyrb53(str, seed) {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
    h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
    h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }

  /**
   * @param {string} name      volunteer's full name
   * @param {string} dateISO   completion date, 'YYYY-MM-DD'
   * @param {number[]} scores  four whole-number percentages, module 1..4
   * @returns {string}         e.g. 'HAND-7K3P-Q9XM'
   */
  function makeCertCode(name, dateISO, scores) {
    const payload = [CODE_VERSION, normalizeName(name), String(dateISO).trim()]
      .concat(scores.map(s => String(Math.round(Number(s)))))
      .join('|');
    let n = cyrb53(payload, 0x48414e44); // 'HAND'
    let out = '';
    for (let i = 0; i < 8; i++) {      // 8 base32 chars = 40 bits
      out = ALPHABET[n % 32] + out;
      n = Math.floor(n / 32);
    }
    return 'HAND-' + out.slice(0, 4) + '-' + out.slice(4);
  }

  /** Tolerate lowercase, missing dashes/spaces, and O/I/L typed for 0/1. */
  function normalizeCode(code) {
    let c = String(code || '').toUpperCase().replace(/[\s-]/g, '');
    if (c.startsWith('HAND')) c = c.slice(4);
    c = c.replace(/O/g, '0').replace(/[IL]/g, '1');
    return c;
  }

  function codesMatch(a, b) {
    return normalizeCode(a) === normalizeCode(b) && normalizeCode(a).length === 8;
  }

  global.HandCert = { makeCertCode, normalizeName, normalizeCode, codesMatch };
})(typeof window !== 'undefined' ? window : globalThis);
