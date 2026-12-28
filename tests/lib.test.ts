import axios from 'axios';
import { createServer, Server } from 'node:http';
import { AddressInfo } from 'node:net';
import { Api } from '..';
import * as LibApiClass from '../lib/api-class';
import { ApiError } from '../lib/utils';

// These tests use the built files and a local server, so axios is not mocked here.
describe('built files for Node.js', () => {
  let server: Server;
  let origin: string;

  beforeAll(async () => {
    server = createServer((req, res) => {
      res.statusCode = req.url === '/missing' ? 404 : 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ userAgent: req.headers['user-agent'] }));
    });
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(() => new Promise(resolve => server.close(resolve)));

  test('should send requests with the installed axios', async () => {
    const urls: (string | undefined)[] = [];
    const interceptor = axios.interceptors.request.use(config => {
      urls.push(config.url);
      return config;
    });

    try {
      const api = new Api({ personalAccessToken: 'test-token' });
      const { userAgent } = await api.request<{ userAgent: string }>(`${origin}/`);

      expect(userAgent).toBe(`axios/${axios.VERSION}`);
      expect(urls).toEqual([`${origin}/`]);
    } finally {
      axios.interceptors.request.eject(interceptor);
    }
  });

  test('should throw the ApiError that lib/utils exports', async () => {
    const api = new Api({ personalAccessToken: 'test-token' });

    await expect(api.request(`${origin}/missing`)).rejects.toBeInstanceOf(ApiError);
  });

  test('should expose the same Api class in lib/api-class', () => {
    expect(LibApiClass.Api).toBe(Api);
  });

  test.each(['api-class', 'api-endpoints', 'config', 'utils'])('should have the current exports in lib/%s', name => {
    const built = require(`../lib/${name}`);
    const source = require(`../src/${name}`);

    expect(Object.keys(built).sort()).toEqual(Object.keys(source).sort());
  });
});
