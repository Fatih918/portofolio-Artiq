"use client";

import Link from "next/link";
import { useCallback, useRef, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";

import "./ripple-button.css";

interface RippleButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
}

export default function RippleButton({
  children,
  className,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
  ...props
}: RippleButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const isActiveRef = useRef(false);

  const positionRipple = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    const button = buttonRef.current;
    const ripple = rippleRef.current;
    if (!button || !ripple) return;

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  }, []);

  const handleMouseEnter = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    onMouseEnter?.(event);
    if (event.target !== event.currentTarget || isActiveRef.current) return;

    const ripple = rippleRef.current;
    if (!ripple) return;

    isActiveRef.current = true;
    positionRipple(event);
    ripple.classList.remove("is-leaving");
    ripple.classList.add("is-entering");
  }, [onMouseEnter, positionRipple]);

  const handleMouseMove = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    onMouseMove?.(event);
    if (isActiveRef.current) positionRipple(event);
  }, [onMouseMove, positionRipple]);

  const handleMouseLeave = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    onMouseLeave?.(event);
    if (event.target !== event.currentTarget) return;

    isActiveRef.current = false;
    const ripple = rippleRef.current;
    if (!ripple) return;

    ripple.classList.remove("is-entering");
    ripple.classList.add("is-leaving");
  }, [onMouseLeave]);

  return (
    <Link
      {...props}
      ref={buttonRef}
      className={`ripple-button ${className ?? ""}`.trim()}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span className="ripple-button__label">{children}</span>
      <span ref={rippleRef} className="ripple-button__effect" aria-hidden="true" />
    </Link>
  );
}
