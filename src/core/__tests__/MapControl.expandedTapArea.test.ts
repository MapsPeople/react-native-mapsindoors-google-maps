import { NativeEventEmitter, NativeModules, Platform, resetNativeModules } from 'react-native';
import MapControl from '../MapControl';
import MPMapConfig from '../MPMapConfig';

const native = NativeModules.MapControlModule;

beforeEach(() => {
  resetNativeModules();
  Platform.OS = 'ios';
});

afterEach(() => { Platform.OS = 'ios'; });

describe('expandedTapAreaEnabled', () => {
  it('leaves the tap-area option out of existing configuration payloads', async () => {
    await MapControl.create(new MPMapConfig({ useDefaultMapsIndoorsStyle: true }), NativeEventEmitter);
    const [config] = native.initMapControl.mock.calls[0];
    expect(JSON.parse(JSON.stringify(config))).not.toHaveProperty('expandedTapAreaEnabled');
  });

  it('omits the option and rejects live access on Android', async () => {
    Platform.OS = 'android';
    const config = new MPMapConfig({ useDefaultMapsIndoorsStyle: true, expandedTapAreaEnabled: false });
    const map = await MapControl.create(config, NativeEventEmitter);
    const [payload] = native.initMapControl.mock.calls[0];
    expect(JSON.parse(JSON.stringify(payload))).not.toHaveProperty('expandedTapAreaEnabled');
    await expect(map.setExpandedTapAreaEnabled(false)).rejects.toThrow('only available on iOS');
    await expect(map.getExpandedTapAreaEnabled()).rejects.toThrow('only available on iOS');
    expect(native.setExpandedTapAreaEnabled).not.toHaveBeenCalled();
    expect(native.getExpandedTapAreaEnabled).not.toHaveBeenCalled();
  });

  it.each([false, true])('applies %p at creation and forwards live changes', async (enabled) => {
    const config = new MPMapConfig({ useDefaultMapsIndoorsStyle: true, expandedTapAreaEnabled: enabled });
    const map = await MapControl.create(config, NativeEventEmitter);
    expect(native.initMapControl).toHaveBeenCalledWith(expect.objectContaining({ expandedTapAreaEnabled: enabled }));

    await map.setExpandedTapAreaEnabled(!enabled);
    expect(native.setExpandedTapAreaEnabled).toHaveBeenCalledWith(!enabled);

    // Return a different value from the last setter to verify that the getter reads native state.
    native.getExpandedTapAreaEnabled.mockResolvedValue(enabled);
    await expect(map.getExpandedTapAreaEnabled()).resolves.toBe(enabled);
    expect(native.getExpandedTapAreaEnabled).toHaveBeenCalledTimes(1);
  });
});
