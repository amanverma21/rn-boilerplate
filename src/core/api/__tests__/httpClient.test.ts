import { ApiError } from '../apiError';
import { configureHttpClient, http } from '../httpClient';

const json = (body: unknown, status = 200) =>
  ({
    ok: status >= 200 && status < 300,
    status,
    text: async () => JSON.stringify(body),
  }) as Response;

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>();

beforeEach(() => {
  fetchMock.mockReset();
  global.fetch = fetchMock as unknown as typeof fetch;
  configureHttpClient({ getAccessToken: () => 'token-1' });
});

describe('http', () => {
  it('returns raw bodies and sends auth + query params', async () => {
    fetchMock.mockResolvedValueOnce(json([{ id: 1 }]));

    await expect(http.get('/posts', { params: { _limit: 2, skip: undefined } })).resolves.toEqual([
      { id: 1 },
    ]);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toMatch(/\/posts\?_limit=2$/);
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer token-1');
  });

  it('unwraps the { status, data } envelope', async () => {
    fetchMock.mockResolvedValueOnce(
      json({ status: { success: true, code: 200, message: '' }, data: 7 })
    );
    await expect(http.get('/x')).resolves.toBe(7);
  });

  it('throws an application error when the envelope says success=false', async () => {
    fetchMock.mockResolvedValueOnce(
      json({ status: { success: false, code: 'E1', message: 'Nope' }, data: null })
    );
    await expect(http.post('/x')).rejects.toMatchObject({
      kind: 'application',
      message: 'Nope',
      code: 'E1',
    });
  });

  it('retries GET on 5xx then succeeds', async () => {
    fetchMock.mockResolvedValueOnce(json({}, 503)).mockResolvedValueOnce(json({ ok: true }));
    await expect(http.get('/x')).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('never retries POST', async () => {
    fetchMock.mockResolvedValue(json({}, 500));
    await expect(http.post('/x', {})).rejects.toBeInstanceOf(ApiError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('maps fetch failures to network errors', async () => {
    fetchMock.mockRejectedValue(new TypeError('Network request failed'));
    await expect(http.post('/x')).rejects.toMatchObject({ kind: 'network' });
  });

  it('refreshes once on 401 and replays the request', async () => {
    const refreshSession = jest.fn().mockResolvedValue(true);
    const onUnauthorized = jest.fn();
    configureHttpClient({ getAccessToken: () => 't', refreshSession, onUnauthorized });
    fetchMock.mockResolvedValueOnce(json({}, 401)).mockResolvedValueOnce(json({ me: 1 }));

    await expect(http.get('/me')).resolves.toEqual({ me: 1 });
    expect(refreshSession).toHaveBeenCalledTimes(1);
    expect(onUnauthorized).not.toHaveBeenCalled();
  });

  it('signs out when refresh fails', async () => {
    const onUnauthorized = jest.fn();
    configureHttpClient({
      getAccessToken: () => 't',
      refreshSession: async () => false,
      onUnauthorized,
    });
    fetchMock.mockResolvedValue(json({}, 401));

    await expect(http.get('/me')).rejects.toMatchObject({ status: 401 });
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});
