export interface SefariaSearchResult {
  ref: string;
  heRef: string;
  text: string;
  category: string;
}

export interface SefariaSearchResponse {
  hits: SefariaSearchResult[];
  total_hits: number;
}
