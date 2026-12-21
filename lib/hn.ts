import { cacheLife } from "next/cache";

import { getItem, loadMorePosts } from "./api";
import type { PostType } from "./api";
import { getTimeAgo } from "./utils";

// Server-only cached HN data. Lists and items refresh every 5 minutes.
export const HN_CACHE = { stale: 60, revalidate: 300, expire: 3600 };

export async function getCachedPosts(type: PostType) {
  "use cache";
  cacheLife(HN_CACHE);
  const posts = await loadMorePosts(type, 0, 30);
  return posts.map((post) => (post ? { ...post, timeAgo: getTimeAgo(post.time) } : post));
}

// "remote" keeps items in a cache shared by all server instances, so a
// repeat visit doesn't call Algolia again (it can take seconds).
export async function getCachedItem(id: number) {
  "use cache: remote";
  cacheLife(HN_CACHE);
  return getItem(id);
}
