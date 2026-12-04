import type { APIRoute } from "astro";
import { buildRss } from "../../data/rss";

export const GET: APIRoute = () =>
  new Response(buildRss("en"), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
