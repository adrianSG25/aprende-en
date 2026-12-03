export interface SongLyricsInfo {
  id: number;
  trackName: string;
  artistName: string;
  albumName?: string;
  duration?: number;
  plainLyrics: string;
  source: 'lrclib';
}

interface LrcLibRawItem {
  id: number;
  trackName?: string;
  artistName?: string;
  albumName?: string;
  duration?: number;
  instrumental?: boolean;
  plainLyrics?: string;
  syncedLyrics?: string;
}

const LRCLIB_BASE = 'https://lrclib.net/api/search';
const LRCLIB_CLIENT = 'UKStreetEnglish/1.0 (https://github.com/aprende-en)';
const ITUNES_SEARCH_BASE = 'https://itunes.apple.com/search';

const NOISY_TITLE_PATTERNS = [
  'official music video',
  'official video',
  'lyric video',
  'official audio',
  'remix',
  'sped up',
  'slowed',
  'karaoke',
  'instrumental',
  'live',
  'cover',
  'nightcore',
  '8d'
];

function stripSyncedTimestamps(synced: string): string {
  return synced
    .replace(/\[\d{1,2}:\d{2}(?:\.\d{1,3})?\]/g, '')
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')
    .trim();
}

function normalizeForMatch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanSongQuery(raw: string): string {
  return raw
    .replace(/\(.*?\)/g, ' ')
    .replace(/\[.*?\]/g, ' ')
    .replace(/[—–-]/g, ' ')
    .replace(/\bby\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractUsableLyrics(item: LrcLibRawItem): string {
  if (typeof item.plainLyrics === 'string' && item.plainLyrics.trim().length > 0) {
    return item.plainLyrics.trim();
  }
  if (typeof item.syncedLyrics === 'string' && item.syncedLyrics.trim().length > 0) {
    return stripSyncedTimestamps(item.syncedLyrics);
  }
  return '';
}

function scoreCandidate(item: LrcLibRawItem, queryTokens: string[], lyrics: string): number {
  const track = (item.trackName || '').trim();
  const artist = (item.artistName || '').trim();
  const haystack = normalizeForMatch(`${artist} ${track}`);
  const trackNorm = normalizeForMatch(track);
  const artistNorm = normalizeForMatch(artist);

  let score = 0;

  for (const token of queryTokens) {
    if (token.length >= 2 && haystack.includes(token)) {
      score += 12;
    }
  }

  if (lyrics.length >= 120) {
    score += 20;
  } else if (lyrics.length >= 40) {
    score += 5;
  }

  for (const noise of NOISY_TITLE_PATTERNS) {
    if (trackNorm.includes(noise)) {
      score -= 18;
    }
  }

  // Prefer studio track entries where trackName does not duplicate "Artist - Track"
  if (artistNorm && trackNorm && !trackNorm.includes(artistNorm) && !track.includes(' - ')) {
    score += 10;
  }

  // Prefer full plainLyrics over stripped syncedLyrics when available
  if (item.plainLyrics && item.plainLyrics.trim().length > 0) {
    score += 6;
  }

  return score;
}

async function queryLrcLib(query: string, timeoutMs: number): Promise<LrcLibRawItem[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${LRCLIB_BASE}?q=${encodeURIComponent(query)}`, {
      signal: controller.signal,
      headers: {
        'Lrclib-Client': LRCLIB_CLIENT
      }
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } finally {
    clearTimeout(timer);
  }
}

async function resolveSongViaItunes(
  query: string,
  timeoutMs: number = 4500
): Promise<Array<{ trackName: string; artistName: string }>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(
      `${ITUNES_SEARCH_BASE}?term=${encodeURIComponent(query)}&entity=song&limit=3`,
      { signal: controller.signal }
    );
    if (!res.ok) return [];
    const data = await res.json();
    const rawList: Array<{ trackName?: string; artistName?: string }> = Array.isArray(data?.results)
      ? data.results
      : [];

    const seen = new Set<string>();
    const resolved: Array<{ trackName: string; artistName: string }> = [];
    for (const item of rawList) {
      const trackName = (item.trackName || '').trim();
      const artistName = (item.artistName || '').trim();
      if (!trackName || !artistName) continue;
      const key = `${normalizeForMatch(artistName)}::${normalizeForMatch(trackName)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      resolved.push({ trackName, artistName });
    }
    return resolved;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Busca en tiempo real en LRCLIB (CORS habilitado, sin API key) candidatos de letras reales
 * ordenados por coincidencia de título/artista y limpieza del track.
 * Si LRCLIB no devuelve coincidencias (por ejemplo, por una errata), resuelve el título oficial
 * mediante iTunes Search API y vuelve a consultar LRCLIB.
 */
export async function searchOnlineSongCandidates(
  rawQuery: string,
  limit: number = 5
): Promise<SongLyricsInfo[]> {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  try {
    let rawResults = await queryLrcLib(trimmed, 6000);
    const cleaned = cleanSongQuery(trimmed);
    let effectiveQuery = cleaned || trimmed;

    if (rawResults.length === 0 && cleaned && cleaned !== trimmed) {
      rawResults = await queryLrcLib(cleaned, 6000);
    }

    if (rawResults.length === 0) {
      const itunesMatches = await resolveSongViaItunes(cleaned || trimmed);
      for (const match of itunesMatches.slice(0, 2)) {
        const correctedQuery = `${match.trackName} ${match.artistName}`.trim();
        rawResults = await queryLrcLib(correctedQuery, 6000);
        if (rawResults.length === 0) {
          const strippedTrack = cleanSongQuery(match.trackName);
          if (strippedTrack) {
            const fallbackQuery = `${strippedTrack} ${cleanSongQuery(match.artistName)}`.trim();
            rawResults = await queryLrcLib(fallbackQuery, 6000);
            if (rawResults.length > 0) {
              effectiveQuery = fallbackQuery;
              break;
            }
          }
        } else {
          effectiveQuery = correctedQuery;
          break;
        }
      }
    }

    if (rawResults.length === 0) return [];

    const queryTokens = normalizeForMatch(effectiveQuery)
      .split(' ')
      .filter((t) => t.length >= 2);

    const scored = rawResults
      .filter((item) => item && item.instrumental !== true)
      .map((item) => {
        const lyrics = extractUsableLyrics(item);
        return {
          item,
          lyrics,
          score: scoreCandidate(item, queryTokens, lyrics)
        };
      })
      .filter((entry) => entry.lyrics.length >= 30);

    scored.sort((a, b) => b.score - a.score);

    const seen = new Set<string>();
    const results: SongLyricsInfo[] = [];

    for (const entry of scored) {
      const trackName = (entry.item.trackName || trimmed).trim();
      const artistName = (entry.item.artistName || 'Artista desconocido').trim();
      const dedupeKey = `${normalizeForMatch(artistName)}::${normalizeForMatch(trackName)}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      results.push({
        id: entry.item.id,
        trackName,
        artistName,
        albumName: entry.item.albumName?.trim() || undefined,
        duration: typeof entry.item.duration === 'number' ? entry.item.duration : undefined,
        plainLyrics: entry.lyrics,
        source: 'lrclib'
      });

      if (results.length >= limit) break;
    }

    return results;
  } catch (err) {
    console.warn('No se pudo consultar LRCLIB en vivo:', err);
    return [];
  }
}

/**
 * Devuelve el mejor resultado único de letra real para una canción dada.
 */
export async function fetchOnlineSongLyrics(rawQuery: string): Promise<SongLyricsInfo | null> {
  const candidates = await searchOnlineSongCandidates(rawQuery, 1);
  return candidates[0] || null;
}
