"use client";

import { useState } from "react";

import Link, { LinkProps, useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof LinkProps
> {
  href: string;
  exact?: boolean;
  children: React.ReactNode;
}

// Exposes the link's pending state as a data attribute, so parents can
// style it with `has-[[data-link-pending=true]]:` while navigation is in flight.
const PendingHint = () => {
  const { pending } = useLinkStatus();
  return <span aria-hidden hidden data-link-pending={pending} />;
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
      <PendingHint />
    </Link>
  );
};
