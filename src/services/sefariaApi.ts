import { SefariaSearchResponse } from '../types/sefaria';

const SEFARIA_API_BASE = 'https://www.sefaria.org/api';

export async function searchVerbRoot(root: string): Promise<SefariaSearchResponse> {
  const query = encodeURIComponent(root);
  const filters = encodeURIComponent('Tanakh');

  const response = await fetch(
    `${SEFARIA_API_BASE}/search-wrapper?q=${query}&filters=${filters}&field=exact&sort=relevance`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch results from Sefaria');
  }

  const data = await response.json();

  return {
    hits: data.hits || [],
    total_hits: data.total || 0
  };
}
