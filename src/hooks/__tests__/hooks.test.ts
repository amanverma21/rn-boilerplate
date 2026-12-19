import { act, renderHook } from '@testing-library/react-native';

import { useBoolean } from '../useBoolean';
import { useDebounce, useDebouncedCallback } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('only emits the last value after the delay', () => {
    const { result, rerender } = renderHook(({ v }: { v: string }) => useDebounce(v, 300), {
      initialProps: { v: 'a' },
    });
    rerender({ v: 'ab' });
    rerender({ v: 'abc' });
    expect(result.current).toBe('a');
    act(() => jest.advanceTimersByTime(300));
    expect(result.current).toBe('abc');
  });

  it('debounced callback calls the latest fn once', () => {
    const fn = jest.fn();
    const { result } = renderHook(() => useDebouncedCallback(fn, 200));
    result.current(1);
    result.current(2);
    act(() => jest.advanceTimersByTime(200));
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(2);
  });
});

describe('useBoolean', () => {
  it('toggles', () => {
    const { result } = renderHook(() => useBoolean());
    act(() => result.current.toggle());
    expect(result.current.value).toBe(true);
    act(() => result.current.off());
    expect(result.current.value).toBe(false);
  });
});
