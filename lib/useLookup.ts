"use client";
import { useEffect, useState } from "react";
import { loadLookup } from "./demo";
export function useLookup() {
  const [lk, setLk] = useState<Awaited<ReturnType<typeof loadLookup>> | null>(null);
  const [err, setErr] = useState(false);
  useEffect(() => { loadLookup().then(setLk).catch(() => setErr(true)); }, []);
  return { lk, err };
}
