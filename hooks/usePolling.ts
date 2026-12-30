"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UsePollingOptions<T> {
  fetcher: () => Promise<T>;
  intervalMs?: number;
  enabled?: boolean;
}

/**
 * هوُک عمومی نظارت دوره‌ای.
 * هر پنلی که داده‌اش زنده تغییر می‌کند (صف نوبت) از همین استفاده می‌کند
 * تا منطق «زمان‌بندی + پاک‌سازی + جلوگیری از هم‌پوشانی درخواست» یک‌جا بنشیند.
 */
export function usePolling<T>({ fetcher, intervalMs = 8000, enabled = true }: UsePollingOptions<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState("");

  // ref تا callback در closure قدیمی گیر نکند و interval همیشه تازه باشد.
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const tick = useCallback(async () => {
    try {
      const result = await fetcherRef.current();
      setData(result);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    setLoading(true);
    void tick();
    const id = setInterval(() => void tick(), intervalMs);
    return () => clearInterval(id);
  }, [enabled, intervalMs, tick]);

  return { data, loading, error, refresh: tick };
}
