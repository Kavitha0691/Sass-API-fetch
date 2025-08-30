import axios from "axios";

const BASE_URL = "https://openlibrary.org";

export interface BookDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface SearchResponse {
  docs: BookDoc[];
}

export const searchBooks = async (q: string): Promise<BookDoc[]> => {
  const response = await axios.get<SearchResponse>(`${BASE_URL}/search.json`, {
  params: { q, limit: 10 },
});

  return response.data.docs;
};
