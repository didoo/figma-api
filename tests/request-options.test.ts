import http from 'http';
import { AddressInfo } from 'net';
import { Api } from '../src/api-class';
import { ApiError } from '../src/utils';

type RequestOptions = Api['requestOptions'];

// No mock of axios here: these requests go to servers on 127.0.0.1.
describe('requestOptions', () => {
  const servers: http.Server[] = [];
  let received: { method?: string, url?: string, headers: http.IncomingHttpHeaders, body: string }[];
  let origin: string;
  let otherOrigin: string;

  const listen = async () => {
    const server = http.createServer(async (request, response) => {
      let body = '';
      for await (const chunk of request) body += chunk;
      received.push({ method: request.method, url: request.url, headers: request.headers, body });
      if (request.url === '/silent') return;
      response.writeHead(200, { 'Content-Type': 'application/json' });
      if (request.url === '/unfinished') response.write('{"name":');
      else response.end('{"name":"test"}');
    });
    servers.push(server);
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  };

  beforeAll(async () => {
    origin = await listen();
    otherOrigin = await listen();
  });

  beforeEach(() => {
    received = [];
  });

  afterAll(() => Promise.all(servers.map(server => new Promise(resolve => {
    server.close(resolve);
    server.closeAllConnections();
  }))));

  describe.each([
    ['personal access token', { personalAccessToken: 'test-token' }, 'x-figma-token', 'test-token'],
    ['OAuth token', { oAuthToken: 'test-token' }, 'authorization', 'Bearer test-token'],
  ])('%s', (_name, token, header, value) => {
    const createApi = (requestOptions?: RequestOptions) => new Api({ ...token, requestOptions });

    test('should end a request without an answer after the timeout', async () => {
      const error = await createApi({ timeout: 100 }).request<any>(`${origin}/silent`).catch(e => e);

      expect(error).toBeInstanceOf(ApiError);
      expect(error.error.code).toBe('ECONNABORTED');
      expect(received).toHaveLength(1);
    });

    test.each(['/silent', '/unfinished'])('should cancel all requests of the instance with a signal (%s)', async path => {
      const controller = new AbortController();
      const api = createApi({ signal: controller.signal });
      const requests = [1, 2].map(() => api.request<any>(origin + path).catch(e => e));
      setTimeout(() => controller.abort(), 100);

      for (const error of await Promise.all(requests)) {
        expect(error).toBeInstanceOf(ApiError);
        expect(error.error.code).toBe('ERR_CANCELED');
      }
      expect(received).toHaveLength(2);
      await expect(api.request(`${origin}/file`)).rejects.toMatchObject({ error: { code: 'ERR_CANCELED' } });
      expect(received).toHaveLength(2);
    });

    test('should apply maxContentLength', async () => {
      await expect(createApi({ maxContentLength: 5 }).request(`${origin}/file`)).rejects.toThrow('maxContentLength size of 5 exceeded');
      await expect(createApi({ maxContentLength: 50 }).request(`${origin}/file`)).resolves.toEqual({ name: 'test' });
    });

    test('should send the request through a proxy', async () => {
      const { hostname, port } = new URL(origin);
      const api = createApi({ proxy: { host: hostname, port: Number(port) } });

      await expect(api.request('http://figma.invalid/file')).resolves.toEqual({ name: 'test' });
      expect(received).toMatchObject([{ url: 'http://figma.invalid/file', headers: { [header]: value } }]);
    });

    test('should not change the address, method, data, headers or type of the answer', async () => {
      const replaced = jest.fn(() => { throw new Error('replaced'); });
      const options = {
        url: `${otherOrigin}/other`,
        baseURL: otherOrigin,
        allowAbsoluteUrls: false,
        params: { other: 1 },
        socketPath: '/nowhere.sock',
        method: 'DELETE',
        data: { other: 1 },
        transformRequest: replaced,
        headers: { [header]: 'other', 'X-Other': 'other' },
        auth: { username: 'other', password: 'other' },
        withXSRFToken: replaced,
        xsrfHeaderName: header,
        xsrfCookieName: 'other',
        adapter: replaced,
        transport: { request: replaced },
        env: { fetch: replaced },
        beforeRedirect: replaced,
        responseType: 'text',
        timeout: 5000,
      };
      const before = { ...options };
      const api = createApi(options as RequestOptions);

      await expect(api.request(`${origin}/file`)).resolves.toEqual({ name: 'test' });
      await expect(api.request(`${origin}/file`, { method: 'POST', data: { name: 'test' } })).resolves.toEqual({ name: 'test' });

      expect(received).toMatchObject([
        { method: 'GET', url: '/file', body: '', headers: { [header]: value, host: new URL(origin).host } },
        { method: 'POST', url: '/file', body: '{"name":"test"}', headers: { [header]: value, host: new URL(origin).host } },
      ]);
      for (const { headers } of received) expect(headers).not.toHaveProperty('x-other');
      expect(replaced).not.toHaveBeenCalled();
      expect(options).toEqual(before);
    });

    // Axios writes this header only in a browser, so the test looks at the config that Axios has used.
    test('should not change the XSRF header and cookie names', async () => {
      const options = { xsrfHeaderName: header, xsrfCookieName: 'other', maxContentLength: 5 };
      const error = await createApi(options as RequestOptions).request<any>(`${origin}/file`).catch(e => e);

      expect(error).toBeInstanceOf(ApiError);
      expect(error.error.config).toMatchObject({ xsrfHeaderName: 'X-XSRF-TOKEN', xsrfCookieName: 'XSRF-TOKEN', maxContentLength: 5 });
    });

    test('should be optional', async () => {
      await expect(new Api(token).request(`${origin}/file`)).resolves.toEqual({ name: 'test' });
      expect(received).toMatchObject([{ method: 'GET', url: '/file', headers: { [header]: value } }]);
    });
  });

  test('should not accept the options that the library sets', () => {
    const options: RequestOptions[] = [
      { timeout: 1000, signal: new AbortController().signal, proxy: false, maxContentLength: 1000 },
      // @ts-expect-error
      { url: '' },
      // @ts-expect-error
      { method: 'GET' },
      // @ts-expect-error
      { data: {} },
      // @ts-expect-error
      { headers: {} },
      // @ts-expect-error
      { xsrfHeaderName: '' },
      // @ts-expect-error
      { xsrfCookieName: '' },
      // @ts-expect-error
      { responseType: 'text' },
    ];
    expect(options).toHaveLength(8);
  });
});
