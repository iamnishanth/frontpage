"use client";

import { createContext, useContext, useState } from "react";

import { usePathname } from "next/navigation";

import { PostLoading } from "./post-loading";

type PendingPostContextValue = {
  pendingHref: string | null;
  setPendingHref: React.Dispatch<React.SetStateAction<string | null>>;
};

// Default is a no-op, so links outside the provider (the sidebar) do nothing.
const PendingPostContext = createContext<PendingPostContextValue>({
  pendingHref: null,
  setPendingHref: () => {},
});

export const usePendingPost = () => useContext(PendingPostContext);

// Tracks which post link is navigating, so the post panel can show its
// loading state the moment a post is clicked, before the server responds.
export const PendingPostProvider = ({ children }: { children: React.ReactNode }) => {
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  return (
    <PendingPostContext.Provider value={{ pendingHref, setPendingHref }}>
      {children}
    </PendingPostContext.Provider>
  );
};

// Shows the post loading skeleton while a post navigation is pending.
export const PostPanel = ({ children }: { children: React.ReactNode }) => {
  const { pendingHref } = usePendingPost();
  const pathname = usePathname();

  if (pendingHref && pendingHref !== pathname) {
    return <PostLoading />;
  }

  return children;
};
