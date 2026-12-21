import { cacheLife } from "next/cache";

import { getItem, loadMorePosts } from "./api";
import type { PostType } from "./api";

// Server-only cached HN data. Lists and items refresh every 5 minutes.
export const HN_CACHE = { stale: 60, revalidate: 300, expire: 3600 };

export async function getCachedPosts(type: PostType) {
  "use cache";
  cacheLife(HN_CACHE);
  return loadMorePosts(type, 0, 30);
}

export async function getCachedItem(id: number) {
  "use cache";
  cacheLife(HN_CACHE);
  return getItem(id);
}
