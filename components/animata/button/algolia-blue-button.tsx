import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import "./algolia-blue-button.css";

interface AlgoliaBlueButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
}

export default function AlgoliaBlueButton({
  children,
  className,
  ...props
}: AlgoliaBlueButtonProps) {
  return (
    <Link {...props} className={`algolia-blue-btn ${className ?? ""}`.trim()}>
      {children}
    </Link>
  );
}
