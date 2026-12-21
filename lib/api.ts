// Frontend post types (user-facing routes)
export type PostType = "news" | "newest" | "ask" | "show" | "jobs";

// API post types (HackerNews API endpoints)
export type ApiPostType = "new" | "top" | "best" | "ask" | "show" | "job";

// Valid post types array for validation
export const VALID_POST_TYPES: PostType[] = ["news", "newest", "ask", "show", "jobs"];

export type Item = {
  id: number;
  deleted?: boolean;
  type: "story" | "comment" | "job" | "poll" | "pollopt";
  by?: string;
  time: number;
  text?: string;
  dead?: boolean;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
  comments?: Item[];
};

export type AlgoliaItem = {
  id: number;
  created_at: string;
  created_at_i: number;
  type: string;
  author: string;
  title?: string;
  url?: string;
  text?: string;
  points: number;
  parent_id: number | null;
  story_id: number | null;
  children: AlgoliaItem[];
};

// Cache HN API responses so repeat requests are served from cache
// instead of re-rendering on every hit.
const REVALIDATE_SECONDS = 300;

// Function to fetch item details by ID
const fetchItem = async (id: number): Promise<Item> => {
  const response = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  return await response.json();
};

// Function to get the New, Top, Best, Ask, and Show
export const getStories = async (type: ApiPostType, offset = 0, limit = 30) => {
  const response = await fetch(`https://hacker-news.firebaseio.com/v0/${type}stories.json`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  let data: number[] = await response.json();
  data = data.slice(offset, offset + limit); // fetch stories with pagination

  const storyPromises = data.map((storyId) => fetchItem(storyId));
  return Promise.all(storyPromises);
};

export const getItem = async (id: number): Promise<AlgoliaItem> => {
  const response = await fetch(`https://hn.algolia.com/api/v1/items/${id}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  const data = await response.json();
  return data;
};

// Helper function to map frontend types to API types
const mapPostType = (type: PostType): ApiPostType => {
  if (type === "news") return "top";
  else if (type === "newest") return "new";
  else if (type === "ask") return "ask";
  else if (type === "show") return "show";
  else if (type === "jobs") return "job";
  return "best";
};

// Function to load more posts with type mapping
export const loadMorePosts = async (type: PostType, offset: number, limit: number = 30) => {
  const postType = mapPostType(type);
  return await getStories(postType, offset, limit);
};
