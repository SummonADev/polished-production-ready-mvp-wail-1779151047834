import { useState, useCallback } from 'react';
import { loadState, saveState } from '@/lib/storage';
import type { AppState } from '@/types';

export function useAppState() {
  const [state, setState] = useState<AppState>(() => loadState());

  const update = useCallback((updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  const refresh = useCallback(() => {
    setState(loadState());
  }, []);

  return { state, update, refresh };
}
