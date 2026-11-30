import { NativeModules } from 'react-native';
import MapsIndoors from '../index';

// Core sends 'unknown' unless this package's index.ts passes its version in via setSdkVersion().
it('load() sends the package version to native', async () => {
  await MapsIndoors.load('key');
  expect(NativeModules.MapsIndoorsModule.loadMapsIndoors)
    .toHaveBeenCalledWith('key', null, require('../package.json').version);
});
