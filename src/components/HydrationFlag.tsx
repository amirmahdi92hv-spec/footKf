"use client";
import { useEffect } from "react";
/** Tells the pre-paint watchdog that React hydrated. If it never does, the watchdog turns the "js" class off so nothing stays hidden. */
export function HydrationFlag() {
  useEffect(() => { (window as unknown as { __fk?: number }).__fk = 1; }, []);
  return null;
}
