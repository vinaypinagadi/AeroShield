import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { useTheme } from '../useTheme';

describe('useTheme Custom Hook Logic', () => {
  const mockLocalStorage: Record<string, string> = {};

  beforeEach(() => {
    for (const key of Object.keys(mockLocalStorage)) delete mockLocalStorage[key];

    vi.stubGlobal('localStorage', {
      getItem: (k: string) => mockLocalStorage[k] ?? null,
      setItem: (k: string, v: string) => {
        mockLocalStorage[k] = String(v);
      },
      removeItem: (k: string) => {
        delete mockLocalStorage[k];
      },
    });

    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('provides a functional hook export for theme management', () => {
    expect(typeof useTheme).toBe('function');
  });
});
