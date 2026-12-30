import type { APIRoute } from 'astro';
import catalogue from '../../data/zcp-regional-availability.json';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(JSON.stringify(catalogue), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
