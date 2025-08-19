import { CONSTANTS } from '@cornerstonejs/core';

const { VIEWPORT_PRESETS } = CONSTANTS;

const MY_VR_PRESET_NAME = 'CT-MyHighContrast';

export default function getCustomizationModule() {
  const myPreset = {
    ...(VIEWPORT_PRESETS.find(p => p.name === 'CT-Bone') || {}),
    name: MY_VR_PRESET_NAME,
  } as any;

  return [
    {
      name: 'cornerstone.3dVolumeRendering',
      value: {
        volumeRenderingPresets: [...VIEWPORT_PRESETS, myPreset],
        volumeRenderingQualityRange: { min: 1, max: 4, step: 1 },
      },
    },
  ];
}


