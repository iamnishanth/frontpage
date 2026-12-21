"use client";

import { Suspense, useEffect, useState } from "react";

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

// Renders a marker when this link matches the current URL. Parents style
// the active state with `has-[[data-nav-active]]:`. It reads the URL, so it
// sits in its own Suspense boundary: the prerendered shell does not know the
// post id, and the marker fills in when the page streams or hydrates.
const ActiveMarker = ({ href, exact }: { href: string; exact: boolean }) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);
  return isActive ? <span hidden data-nav-active /> : null;
};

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
    >
      {children}
      <Suspense fallback={null}>
        <ActiveMarker href={href} exact={exact} />
      </Suspense>
      <PendingReporter href={href} />
    </Link>
  );
};
