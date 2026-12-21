"use client";

import { useEffect, useState } from "react";

import Link, { LinkProps, useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";

import { usePendingPost } from "./pending-post";

interface NavLinkProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof LinkProps
> {
  href: string;
  exact?: boolean;
  children: React.ReactNode;
}

// Reports this link's pending state to the post panel, so it can show
// a loading state while navigation is in flight.
const PendingReporter = ({ href }: { href: string }) => {
  const { pending } = useLinkStatus();
  const { setPendingHref } = usePendingPost();

  useEffect(() => {
    if (pending) {
      setPendingHref(href);
    } else {
      setPendingHref((current) => (current === href ? null : current));
    }
  }, [pending, href, setPendingHref]);

  return null;
};

export const NavLink = ({ href, exact = false, children, ...props }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  // Prefetch only on user intent (hover, focus, touch), not when the link
  // scrolls into view. Viewport prefetching fired dozens of requests per
  // page view; intent-based prefetching keeps navigation instant and cheap.
  const [intent, setIntent] = useState(false);
  const showIntent = () => setIntent(true);

  return (
    <Link
      href={href}
      prefetch={intent ? null : false}
      onMouseEnter={showIntent}
      onTouchStart={showIntent}
      onFocus={showIntent}
      {...props}
      data-active={isActive}
      data-pathname={pathname}
    >
      {children}
      <PendingReporter href={href} />
    </Link>
  );
};
