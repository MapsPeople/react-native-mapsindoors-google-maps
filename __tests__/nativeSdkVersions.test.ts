import {readFileSync, readdirSync} from 'fs';
import {join} from 'path';

const root = join(__dirname, '..');
const read = (file: string) => readFileSync(join(root, file), 'utf8');
const podspec = readdirSync(root).find(file => file.endsWith('.podspec')) as string;

describe('iOS SDK version', () => {
  it('pins the native Swift packages and ships a discovery-only podspec', () => {
    const manifest = read('Package.swift');
    expect(manifest).toMatch(/let iosSdkVersion = "\d+\.\d+\.\d+"/);
    for (const name of ['mapsindoors-googlemaps-ios', 'mapsindoors-codable-ios']) {
      expect(manifest).toContain(`https://github.com/MapsPeople/${name}.git", exact: Version(stringLiteral: iosSdkVersion)`);
    }
    expect(read(podspec)).not.toMatch(/^\s*(?:s\.dependency|spm_dependency)\b/m);
    expect(JSON.parse(read('package.json')).files).toContain(podspec);
  });

  it('ships Package.swift in the npm package', () => {
    expect(JSON.parse(read('package.json')).files).toContain('Package.swift');
  });
});
