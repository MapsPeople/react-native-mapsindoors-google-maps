import MapsIndoors from './src/core/index';
import { setSdkVersion } from './src/core/MapsIndoors';

setSdkVersion(require('./package.json').version);

export * from './src/core/index';
export default MapsIndoors;
