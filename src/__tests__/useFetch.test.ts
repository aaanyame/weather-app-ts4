import { renderHook, act } from '@testing-library/react';
import useFetch from '../hooks/useFetch';

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ hello: 'world' })
  })
) as any;

test('useFetch returns data and allows refetch', async () => {
  const { result, waitForNextUpdate } = renderHook(() => useFetch('/dummy'));
  // wait for fetch
  await waitForNextUpdate();
  expect(result.current.data).toEqual({ hello: 'world' });
  act(() => { result.current.refetch(); });
  await waitForNextUpdate();
  expect(result.current.data).toEqual({ hello: 'world' });
});
