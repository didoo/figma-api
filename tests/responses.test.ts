import { createServer, Server } from 'http';
import { AddressInfo } from 'net';
import axios from 'axios';
import { Api, oAuthToken } from '../src/api-class';
import { ApiError } from '../src/utils';

// These tests use the real axios against a local server, because axios decides what becomes of a body.
const html = '<!DOCTYPE html><title>Please sign in</title>';
const brokenJson = '{"name":"My file","document":{"id":"0:0"';

const answers: { [path: string]: { status: number, type?: string, body: string } } = {
  '/json': { status: 200, type: 'application/json', body: '{"name":"My file"}' },
  '/json-as-text': { status: 200, type: 'text/plain', body: '{"name":"My file"}' },
  '/html': { status: 200, type: 'text/html', body: html },
  '/broken-json': { status: 200, type: 'application/json', body: brokenJson },
  '/empty': { status: 200, body: '' },
  '/empty-json': { status: 200, type: 'application/json', body: '' },
  '/no-content': { status: 204, body: '' },
  '/bad-gateway': { status: 502, type: 'text/html', body: html },
};

describe('responses of a server', () => {
  let server: Server;
  let origin: string;

  beforeAll(async () => {
    server = createServer((req, res) => {
      const { status, type, body } = answers[req.url!.split('?')[0]];
      res.writeHead(status, type ? { 'Content-Type': type } : {});
      res.end(body);
    });
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(() => new Promise(resolve => server.close(resolve)));

  afterEach(() => jest.restoreAllMocks());

  const callers: [string, (path: string) => Promise<unknown>][] = [
    ['Api.request', path => new Api({ personalAccessToken: 'test-token' }).request(`${origin}${path}`)],
    ['oAuthToken', path => {
      // oAuthToken has a fixed address, so send its request to the local server.
      const post = axios.post;
      jest.spyOn(axios, 'post').mockImplementation((url, data, config) => (
        post(url.replace('https://api.figma.com/v1/oauth/token', `${origin}${path}`), data, config)
      ));
      return oAuthToken('test-client', 'test-secret', 'https://example.com/callback', 'test-code', 'authorization_code');
    }],
  ];

  const getRejection = (promise: Promise<unknown>): Promise<any> => promise.then(
    data => { throw new Error(`Expected a rejection but got ${JSON.stringify(data)}`); },
    reason => reason,
  );

  describe.each(callers)('%s', (_name, call) => {
    test.each([
      ['a page of HTML', '/html', html],
      ['broken JSON', '/broken-json', brokenJson],
    ])('should throw ApiError for %s with status 200', async (_case, path, body) => {
      const error = await getRejection(call(path));

      expect(error).toBeInstanceOf(ApiError);
      expect(error.message).toBe('Expected JSON but received text with status code 200');
      expect(axios.isAxiosError(error.error)).toBe(true);
      expect(error.error.code).toBe('ERR_BAD_RESPONSE');
      expect(error.error.response.status).toBe(200);
      expect(error.error.response.data).toBe(body);
      expect(error.error.config).toBe(error.error.response.config);
      expect(error.error.request).toBe(error.error.response.request);
    });

    test('should keep the status of a page of HTML with status 502', async () => {
      const error = await getRejection(call('/bad-gateway'));

      expect(error).toBeInstanceOf(ApiError);
      expect(error.message).toBe('Request failed with status code 502');
      expect(error.error.response.status).toBe(502);
      expect(error.error.response.data).toBe(html);
    });

    test.each(['/empty', '/empty-json'])('should still return an empty string for %s', async (path) => {
      await expect(call(path)).resolves.toBe('');
    });

    test.each(['/json', '/json-as-text'])('should return the parsed data for %s', async (path) => {
      await expect(call(path)).resolves.toEqual({ name: 'My file' });
    });
  });

  test('Api.request should still return an empty string for status 204', async () => {
    await expect(callers[0][1]('/no-content')).resolves.toBe('');
  });
});
