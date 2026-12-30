import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapControls component properties and stories.
 *
 * Описания свойств и историй компонента MapControls.
 */
export const wikiDescriptionsMapControls: StorybookComponentsDescriptionItem = {
  name: 'MapControls',
  description: {
    en: 'Positioned map controls toolbar container anchoring modular zoom, geolocation, layer switcher, scale, fit-markers, fullscreen, or custom controls to any corner',
    ru: 'Позиционируемый контейнер панели контролов карты для размещения модульных контролов масштаба, геолокации, слоёв, линейки, меток, полного экрана или пользовательских кнопок в любом углу'
  },
  possibilities: {
    en: [
      'RTL-aware corner positioning (`topStart`, `topEnd`, `bottomStart`, `bottomEnd`)',
      'vertical and horizontal toolbar orientation (`direction`) with `role="toolbar"` and `aria-orientation`',
      'declarative built-in controls (`showZoom`, `showGeolocation`, `showMapType`, `showScale`, `showFitMarkers`, `showFullscreen`)',
      'custom `#default` slot for arbitrary control composition'
    ],
    ru: [
      'RTL-совместимое позиционирование по углам (`topStart`, `topEnd`, `bottomStart`, `bottomEnd`)',
      'вертикальная и горизонтальная ориентация панели (`direction`) с `role="toolbar"` и `aria-orientation`',
      'декларативные встроенные контролы (`showZoom`, `showGeolocation`, `showMapType`, `showScale`, `showFitMarkers`, `showFullscreen`)',
      'пользовательский слот `#default` для произвольной композиции контролов'
    ]
  },
  import: [
    'import { ref } from \'vue\''
  ],
  render: `
    <div style="position: relative; width: 320px; height: 220px;">
      <DesignComponent v-bind="args" />
    </div>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'toolbar')
  `,
  stories: [
    {
      id: 'MapControlsPositions',
      name: {
        en: 'Positions and direction',
        ru: 'Позиции и направление'
      },
      propsName: ['position', 'direction'],
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 200px;">
          <DesignComponent position="topStart" direction="horizontal" show-zoom data-testid="controls-top-start" />
          <DesignComponent position="topEnd" direction="vertical" show-zoom show-fullscreen data-testid="controls-top-end" />
          <DesignComponent position="bottomStart" direction="horizontal" :show-zoom="false" show-scale data-testid="controls-bottom-start" />
          <DesignComponent position="bottomEnd" direction="horizontal" :show-zoom="false" show-geolocation data-testid="controls-bottom-end" />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('controls-top-start')).toHaveClass('design-component--position--topStart')
await expect(canvas.getByTestId('controls-top-start')).toHaveClass('design-component--direction--horizontal')
await expect(canvas.getByTestId('controls-top-end')).toHaveClass('design-component--position--topEnd')
await expect(canvas.getByTestId('controls-bottom-start')).toHaveClass('design-component--position--bottomStart')
await expect(canvas.getByTestId('controls-bottom-end')).toHaveClass('design-component--position--bottomEnd')
      `
    },
    {
      id: 'MapControlsCustomSlot',
      name: {
        en: 'Custom slot composition',
        ru: 'Пользовательская композиция в слоте'
      },
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 140px;">
          <DesignComponent position="topStart" direction="horizontal" data-testid="controls-custom-slot">
            <button type="button" class="wiki-storybook-button">Reset view</button>
            <button type="button" class="wiki-storybook-button">Traffic</button>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const toolbar = canvas.getByTestId('controls-custom-slot')
await expect(toolbar.querySelectorAll('button').length).toBe(2)
      `
    },
    {
      id: 'MapControlsTestFlagsAndStates',
      name: {
        en: 'Test: Action events and disabled state',
        ru: 'Тест: События действий и отключённое состояние'
      },
      propsName: ['showFitMarkers', 'showFullscreen', 'disabled'],
      setup: `
      const fitCount = ref(0)
      const fullscreenState = ref(false)
      const onFit = () => {
        fitCount.value += 1
      }
      const onFullscreen = (value: boolean) => {
        fullscreenState.value = value
      }
      return { fitCount, fullscreenState, onFit, onFullscreen }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div style="position: relative; width: 320px; height: 180px;">
            <DesignComponent
              position="topStart"
              direction="horizontal"
              :show-zoom="false"
              show-fit-markers
              show-fullscreen
              data-testid="controls-actions"
              @fit-markers="onFit"
              @fullscreen-toggle="onFullscreen"
            />
            <DesignComponent
              position="bottomEnd"
              disabled
              show-zoom
              data-testid="controls-disabled"
            />
          </div>
          <span class="wiki-storybook-card" data-testid="controls-fit-count">{{ fitCount }}</span>
          <span class="wiki-storybook-card" data-testid="controls-fullscreen">{{ String(fullscreenState) }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const actionsToolbar = canvas.getByTestId('controls-actions')
const buttons = actionsToolbar.querySelectorAll<HTMLButtonElement>('button')
await expect(buttons.length).toBe(2)
await step('Activate fit markers and fullscreen buttons', async () => {
  await userEvent.click(buttons[0])
  await userEvent.click(buttons[1])
})
await expect(canvas.getByTestId('controls-fit-count')).toHaveTextContent('1')
await expect(canvas.getByTestId('controls-fullscreen')).toHaveTextContent('true')
await expect(canvas.getByTestId('controls-disabled')).toHaveClass('design-component--disabled')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapControls'} type={'mapControls'}/>

<StorybookDescriptions componentName={'MapControls'} type={'positionsAndDirection'}/>
<Canvas of={Component.MapControlsPositions}/>

<StorybookDescriptions componentName={'MapControls'} type={'customComposition'}/>
<Canvas of={Component.MapControlsCustomSlot}/>
    `,
    events: `
<StorybookDescriptions componentName={'MapControls'} type={'event.fitMarkers'}/>
<StorybookDescriptions componentName={'MapControls'} type={'event.fullscreenToggle'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; height: 140px;">
  <DesignComponent position="topEnd" show-zoom show-fullscreen />
</div>
    `,
    description: 'Positioned map toolbar container (role="toolbar") anchoring custom or auto-rendered map controls to any RTL-aware corner.'
  }
}
