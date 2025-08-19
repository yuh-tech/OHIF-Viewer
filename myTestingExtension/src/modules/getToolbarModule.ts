export default function getToolbarModule() {
  return [
    {
      name: 'MyVRPreset',
      defaults: ({ commandsManager }) => ({
        id: 'MyVRPreset',
        uiType: 'ohif.toolButton',
        props: {
          icon: 'volume-rendering',
          label: 'Apply My VR Preset',
          tooltip: 'Apply CT-MyHighContrast',
          commands: {
            commandName: 'setVolumesPreset',
            commandOptions: { preset: 'CT-MyHighContrast' },
            context: 'CORNERSTONE',
          },
        },
      }),
    },
  ];
}


