import logger from '../middleware/logger';
import { shortcodeRegex } from '../utils/validators';
import { makeUniqueShortcode } from '../utils/shortener';
import { addMinutes } from 'date-fns';

const STORAGE_KEY = 'affordmed_urls';

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveAll(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

export function cleanExpired() {
  const all = loadAll();
  const now = new Date();
  const filtered = all.filter(m => new Date(m.expiresAt) > now);
  if (filtered.length !== all.length) saveAll(filtered);
  return filtered;
}

export function getAllMappings() {
  cleanExpired();
  return loadAll();
}

export function findMapping(shortcode) {
  cleanExpired();
  const all = loadAll();
  return all.find(m => m.shortcode === shortcode) || null;
}

export function createMapping({ longUrl, preferredShortcode = null, validityMinutes = 30 }) {
  const all = loadAll();
  const existsSet = new Set(all.map(x => x.shortcode));

  if (preferredShortcode) {
    if (!shortcodeRegex.test(preferredShortcode)) {
      logger.log('shortcode_invalid_format', { preferredShortcode });
      throw new Error('Preferred shortcode invalid. Use 3-30 chars A-Z a-z 0-9 _ -');
    }
    if (existsSet.has(preferredShortcode)) {
      logger.log('shortcode_collision', { preferredShortcode });
      throw new Error('Preferred shortcode already in use.');
    }
  }

  const shortcode = makeUniqueShortcode(existsSet, preferredShortcode);
  const createdAt = new Date().toISOString();
  const expiresAt = addMinutes(new Date(), Number(validityMinutes)).toISOString();

  const mapping = {
    shortcode,
    longUrl,
    createdAt,
    expiresAt,
    clicks: []
  };

  all.push(mapping);
  saveAll(all);
  logger.log('create_mapping_success', { shortcode, createdAt, expiresAt, longUrl });
  return mapping;
}

export function recordClick(shortcode, metadata = {}) {
  const all = loadAll();
  const idx = all.findIndex(m => m.shortcode === shortcode);
  if (idx === -1) {
    logger.log('record_click_missing', { shortcode });
    return null;
  }

  const click = {
    ts: new Date().toISOString(),
    referrer: metadata.referrer || 'direct',
    ua: metadata.ua || navigator.userAgent || 'unknown',
    timezone: metadata.timezone || (Intl && Intl.DateTimeFormat ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'unknown')
  };

  all[idx].clicks = all[idx].clicks || [];
  all[idx].clicks.push(click);
  saveAll(all);
  logger.log('click_recorded', { shortcode, click });
  return click;
}
