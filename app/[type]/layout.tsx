import { Suspense } from "react";

import { notFound } from "next/navigation";

import { PendingPostProvider, PostPanel } from "@/components/pending-post";
import { PostsHeader } from "@/components/posts-header";
import { PostsLoading } from "@/components/posts-loading";
import { PostsServer } from "@/components/posts-server";
import { PostsWrapper } from "@/components/posts-wrapper";
import { Separator } from "@/components/ui/separator";

import type { PostType } from "@/lib/api";
import { VALID_POST_TYPES } from "@/lib/api";

// Pre-render the 5 list pages and refresh them every 5 minutes (ISR)
// instead of rendering on every request.
export const revalidate = 300;

export function generateStaticParams() {
  return VALID_POST_TYPES.map((type) => ({ type }));
}

export default async function PostsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ type: string }>;
}) {
  const { type: rawType } = await params;
  const type = rawType as PostType;
  if (!VALID_POST_TYPES.includes(type)) {
    return notFound();
  }

  return (
    <PendingPostProvider>
      <div className="flex-1 flex min-h-dvh max-h-dvh h-dvh">
        <PostsWrapper>
          <PostsHeader type={type} />
          <Separator />
          <Suspense fallback={<PostsLoading />}>
            <PostsServer type={type} />
          </Suspense>
        </PostsWrapper>
        <PostPanel>{children}</PostPanel>
      </div>
    </PendingPostProvider>
  );
}
