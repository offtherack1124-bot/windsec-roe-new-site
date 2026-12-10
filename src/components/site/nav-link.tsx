import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function NavLink({
  to,
  className,
  children,
  onClick,
}: {
  to: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (/^https?:/.test(to)) {
    return (
      <a href={to} className={className} onClick={onClick} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  const [beforeHash, hash] = to.split("#");
  const [path, query] = beforeHash.split("?");
  if (query) {
    return (
      <a href={to} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (!path || path === "/") {
    return (
      <Link to="/" hash={hash} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <Link to="/$" params={{ _splat: path.replace(/^\//, "") }} hash={hash} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
