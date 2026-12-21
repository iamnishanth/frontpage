"use client";

import { useParams } from "next/navigation";

import { cn } from "@/lib/utils";

import { usePendingPost } from "./pending-post";

export const PostsWrapper = ({ children }: { children: React.ReactNode }) => {
  const params = useParams();
  const { pendingHref } = usePendingPost();
  // On mobile, switch to the post panel as soon as a post is clicked.
  const showPost = Boolean(params.id || pendingHref);

  return (
    <div
      className={cn(
        "flex flex-col w-1/2 lg:max-w-2xl border-r border-input",
        showPost && "hidden lg:flex",
        !showPost && "w-full lg:w-1/2",
      )}
    >
      {children}
    </div>
  );
};
