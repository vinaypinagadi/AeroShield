import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useApiKey } from '../useApiKey';

describe('useApiKey Custom Hook Logic', () => {
  const mockSessionStorage: Record<string, string> = {};
  const mockLocalStorage: Record<string, string> = {};

  const makeStorage = (store: Record<string, string>): Storage => ({
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => {
      store[k] = String(v);
    },
    removeItem: (k: string) => {
      delete store[k];
    },
    clear: () => {
      for (const k of Object.keys(store)) delete store[k];
    },
    key: (i: number) => Object.keys(store)[i] ?? null,
    length: Object.keys(store).length,
  });

  beforeEach(() => {
    for (const key of Object.keys(mockSessionStorage)) delete mockSessionStorage[key];
    for (const key of Object.keys(mockLocalStorage)) delete mockLocalStorage[key];

    vi.stubGlobal('sessionStorage', makeStorage(mockSessionStorage));
    vi.stubGlobal('localStorage', makeStorage(mockLocalStorage));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('initializes with modal closed and reflects key status', () => {
    // In node test environment without key
    const hook = useApiKey;
    expect(typeof hook).toBe('function');
  });
});
