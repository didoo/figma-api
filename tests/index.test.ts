import { createServer } from 'node:http';
import { AddressInfo } from 'node:net';
import * as PublishedAPI from '..';
import * as FigmaAPI from '../src/index';
import { API_DOMAIN, API_VER, API_VER_WEBHOOKS } from '../src/config';
import { Api } from '../src/api-class';
import { ApiError } from '../src/utils';

describe('index exports', () => {
  test('the package entry point exposes the source API and its types', () => {
    const published: typeof FigmaAPI = PublishedAPI;
    expect(Object.keys(published).sort()).toEqual(Object.keys(FigmaAPI).sort());
  });

  test('should export config constants', () => {
    expect(FigmaAPI.API_DOMAIN).toBe(API_DOMAIN);
    expect(FigmaAPI.API_VER).toBe(API_VER);
    expect(FigmaAPI.API_VER_WEBHOOKS).toBe(API_VER_WEBHOOKS);
  });

  test('should export Api class', () => {
    expect(FigmaAPI.Api).toBe(Api);
    expect(typeof FigmaAPI.Api).toBe('function');
  });

  test('should export oAuthLink and oAuthToken functions', () => {
    expect(typeof FigmaAPI.oAuthLink).toBe('function');
    expect(typeof FigmaAPI.oAuthToken).toBe('function');
  });

  test('should export ApiError class', () => {
    expect(FigmaAPI.ApiError).toBe(ApiError);
  });

  test.each([
    ['source', FigmaAPI],
    ['package entry point', PublishedAPI],
  ])('should export the ApiError that a failed request throws (%s)', async (_, figma) => {
    const server = createServer((_req, res) => {
      res.statusCode = 404;
      res.end();
    });
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));

    try {
      const { port } = server.address() as AddressInfo;
      const api = new figma.Api({ personalAccessToken: 'test-token' });
      const error: any = await api.request(`http://127.0.0.1:${port}/`).catch(e => e);

      expect(error instanceof figma.ApiError).toBe(true);
      expect(error.error.response.status).toBe(404);
    } finally {
      await new Promise(resolve => server.close(resolve));
    }
  });
});
