import { execSync } from 'child_process';
import { join } from 'path';

describe('npm package', () => {
  const packedFiles = (): string[] => {
    const output = execSync('npm pack --dry-run --json', { cwd: join(__dirname, '..'), encoding: 'utf8' });
    return Object.values<any>(JSON.parse(output))[0].files.map((file: { path: string }) => file.path);
  };

  test('should hold only the library and its documentation', () => {
    const files = packedFiles();
    expect(files.filter(path => !path.startsWith('lib/')).sort()).toEqual([
      'CHANGELOG.md',
      'LICENSE',
      'README.md',
      'package.json',
    ]);
    expect(files).toEqual(expect.arrayContaining([
      'lib/index.js',
      'lib/index.d.ts',
      'lib/api-class.d.ts',
      'lib/api-endpoints.d.ts',
      'lib/config.d.ts',
      'lib/utils.d.ts',
      'lib/figma-api.js',
      'lib/figma-api.min.js',
    ]));
  }, 30000);
});
