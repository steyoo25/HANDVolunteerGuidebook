/* ============================================================
   DUKE HAND VOLUNTEER GUIDEBOOK — Certificate Verification Code
   Shared by certificate.html and verify.html.

   Current codes (v2, 'HAND-XXXX-XXXX-XXXX', 12 characters = 60 bits) carry
   the completion date and the four module scores inside them, scrambled
   with the volunteer's name, plus 18 check bits. So verify.html only needs
   the name and the code: it unscrambles the date and scores, and the check
   bits fail (except about 1 time in 260,000) if the name is wrong or the
   code was altered.

   Older codes (v1, 'HAND-XXXX-XXXX', 8 characters) are a plain hash of the
   name, date and scores; checking one needs all of those values.

   IMPORTANT: this only deters casual edits (for example, someone changing
   a score or name on a saved image). It is NOT tamper-proof.
   This script is public, so a determined person can read it and generate a
   valid code for any name, date and scores. Treat a matching code as a
   sanity check, not as proof.
   ============================================================ */

(function (global) {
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

  /** Tolerate lowercase, missing dashes/spaces, and O/I/L typed for 0/1. */
  function normalizeCode(code) {
    let c = String(code || '').toUpperCase().replace(/[\s-]/g, '');
    if (c.startsWith('HAND')) c = c.slice(4);
    c = c.replace(/O/g, '0').replace(/[IL]/g, '1');
    return c;
  }

  /* ── v2: name + code is enough to verify ───────────────────── */

  const V2 = 'duke-hand-cert-v2';
  const SEED = 0x48414e44; // 'HAND'
  const EPOCH = Date.UTC(2025, 0, 1);
  const DAY = 86400000;
  const DATE_BITS = 14n, SCORE_BITS = 7n, CHECK_BITS = 18n;
  const PAYLOAD_BITS = DATE_BITS + 4n * SCORE_BITS;   // 42
  const PAYLOAD_MASK = (1n << PAYLOAD_BITS) - 1n;
  const CHECK_MASK = (1n << CHECK_BITS) - 1n;

  function nameKey(nname) {
    return BigInt(cyrb53(V2 + '|key|' + nname, SEED)) & PAYLOAD_MASK;
  }
  function checkBits(nname, payload) {
    return BigInt(cyrb53(V2 + '|check|' + nname + '|' + payload.toString(), SEED ^ 0x5a5a5a5a)) & CHECK_MASK;
  }

  function dateToDays(dateISO) {
    const [y, m, d] = String(dateISO).trim().split('-').map(Number);
    return Math.round((Date.UTC(y, m - 1, d) - EPOCH) / DAY);
  }
  function daysToDate(days) {
    return new Date(EPOCH + days * DAY).toISOString().slice(0, 10);
  }

  /**
   * @param {string} name      volunteer's full name
   * @param {string} dateISO   completion date, 'YYYY-MM-DD' (2025 to 2069)
   * @param {number[]} scores  four whole-number percentages, module 1..4
   * @returns {string}         e.g. 'HAND-7K3P-Q9XM-2BRT'
   */
  function makeCertCode(name, dateISO, scores) {
    const nname = normalizeName(name);
    let payload = BigInt(Math.min(Math.max(dateToDays(dateISO), 0), 16383));
    scores.forEach(s => {
      const v = Math.min(Math.max(Math.round(Number(s)), 0), 100);
      payload = (payload << SCORE_BITS) | BigInt(v);
    });
    let n = (((payload ^ nameKey(nname)) & PAYLOAD_MASK) << CHECK_BITS) | checkBits(nname, payload);
    let out = '';
    for (let i = 0; i < 12; i++) {
      out = ALPHABET[Number(n & 31n)] + out;
      n >>= 5n;
    }
    return 'HAND-' + out.slice(0, 4) + '-' + out.slice(4, 8) + '-' + out.slice(8);
  }

  /**
   * Read a code against a name.
   * @returns {{status: 'valid', date: string, scores: number[]}
   *         | {status: 'legacy'}     an 8-character v1 code: use legacyCodeMatches
   *         | {status: 'malformed'}  not a code this site makes
   *         | {status: 'mismatch'}}  name and code don't belong together
   */
  function readCertCode(name, code) {
    const c = normalizeCode(code);
    if (c.length === 8 && [...c].every(ch => ALPHABET.includes(ch))) return { status: 'legacy' };
    if (c.length !== 12 || ![...c].every(ch => ALPHABET.includes(ch))) return { status: 'malformed' };

    let n = 0n;
    for (const ch of c) n = (n << 5n) | BigInt(ALPHABET.indexOf(ch));
    const nname = normalizeName(name);
    const payload = ((n >> CHECK_BITS) ^ nameKey(nname)) & PAYLOAD_MASK;
    if ((n & CHECK_MASK) !== checkBits(nname, payload)) return { status: 'mismatch' };

    const scores = [];
    let p = payload;
    for (let i = 0; i < 4; i++) {
      scores.unshift(Number(p & ((1n << SCORE_BITS) - 1n)));
      p >>= SCORE_BITS;
    }
    if (scores.some(s => s > 100)) return { status: 'mismatch' };
    return { status: 'valid', date: daysToDate(Number(p)), scores };
  }

  /* ── v1 (older certificates) ───────────────────────────────── */

  function makeLegacyCode(name, dateISO, scores) {
    const payload = ['duke-hand-cert-v1', normalizeName(name), String(dateISO).trim()]
      .concat(scores.map(s => String(Math.round(Number(s)))))
      .join('|');
    let n = cyrb53(payload, SEED);
    let out = '';
    for (let i = 0; i < 8; i++) {      // 8 base32 chars = 40 bits
      out = ALPHABET[n % 32] + out;
      n = Math.floor(n / 32);
    }
    return 'HAND-' + out.slice(0, 4) + '-' + out.slice(4);
  }

  function legacyCodeMatches(code, name, dateISO, scores) {
    const c = normalizeCode(code);
    return c.length === 8 && c === normalizeCode(makeLegacyCode(name, dateISO, scores));
  }

  global.HandCert = { makeCertCode, readCertCode, legacyCodeMatches, normalizeName, normalizeCode };
})(typeof window !== 'undefined' ? window : globalThis);
