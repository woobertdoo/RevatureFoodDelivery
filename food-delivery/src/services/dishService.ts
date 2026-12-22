export interface Dish {
  id: string;
  name: string;
  /** Price in US dollars */
  price: number;
  /** One sentence */
  description: string;
  imageUrl: string;
}

// ---------- API service ----------
// json-server (mock API) runs at http://localhost:3001
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export async function getDish(id: string, signal?: AbortSignal): Promise<Dish> {
  const response = await fetch(`${API_URL}/dishes/${encodeURIComponent(id)}`, { signal });
  if (response.status === 404) throw new Error('Dish not found.');
  if (!response.ok) throw new Error('Could not load the dish. Please try again.');
  return response.json();
}

