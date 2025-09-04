import { v4 as uuidv4 } from 'uuid';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function generateRandomShortcode(len = 6) {
  let out = '';
  for (let i = 0; i < len; i++) out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return out;
}

export function makeUniqueShortcode(existingSet, prefer = null) {
  if (prefer) return prefer;
  let tries = 0;
  let code;
  do {
    code = generateRandomShortcode(6);
    tries++;
    if (tries > 10) {
      code = uuidv4().slice(0, 8);
      break;
    }
  } while (existingSet.has(code));
  return code;
}
