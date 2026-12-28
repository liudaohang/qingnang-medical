import type { APIRoute } from 'astro';
import { searchIndex } from '../scripts/search-index.js';

/** Static search index fetched asynchronously by /search/ after the page is interactive. */
export const GET: APIRoute = () => new Response(JSON.stringify(searchIndex), {
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, max-age=0, must-revalidate',
  },
});
