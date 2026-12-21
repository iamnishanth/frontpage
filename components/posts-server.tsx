import type { PostType } from "@/lib/api";
import { getCachedPosts } from "@/lib/hn";

import { Posts } from "./posts";

type PostsServerProps = {
  type: PostType;
};

export const PostsServer = async ({ type }: PostsServerProps) => {
  const initialPosts = await getCachedPosts(type);

  return <Posts key={type} type={type} initialPosts={initialPosts} />;
};
