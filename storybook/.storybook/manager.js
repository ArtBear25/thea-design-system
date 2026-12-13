import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming/create'

addons.setConfig({
  theme: create({
    base: 'light', brandTitle: 'Thea',
    brandUrl: './?path=/docs/thea-index--docs', brandTarget: '_self',
    colorPrimary: '#334d60', colorSecondary: '#334d60', appBg: '#f7f8f9',
    appContentBg: '#ffffff', appBorderColor: '#e8e9ea', textColor: '#191c20',
    textMutedColor: '#636a73', barSelectedColor: '#334d60', appBorderRadius: 8,
  }),
  sidebar: { showRoots: true },
  layoutCustomisations: { showToolbar: () => false, showPanel: () => false },
})
