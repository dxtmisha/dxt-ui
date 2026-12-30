import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapControlZoom component properties and stories.
 *
 * Описания свойств и историй компонента MapControlZoom.
 */
export const wikiDescriptionsMapControlZoom: StorybookComponentsDescriptionItem = {
  name: 'MapControlZoom',
  description: {
    en: 'Custom accessible map zoom-in and zoom-out control with optional zoom level readout, min/max clamping, and MapContext integration',
    ru: 'Пользовательский доступный контрол увеличения и уменьшения масштаба карты с опциональным индикатором уровня, границами min/max и связью с MapContext'
  },
  possibilities: {
    en: [
      'vertical and horizontal button arrangements (`direction`)',
      'optional rounded numeric zoom readout (`showLevel`) and configurable `step`',
      'automatic boundary disabling at `minZoom` and `maxZoom`',
      'works seamlessly inside `<Map>` via `MapContext` or standalone via props and `@zoom-in` / `@zoom-out` events'
    ],
    ru: [
      'вертикальное и горизонтальное расположение кнопок (`direction`)',
      'опциональный числовой индикатор масштаба (`showLevel`) и настраиваемый шаг (`step`)',
      'автоматическая блокировка кнопок на границах `minZoom` и `maxZoom`',
      'работает внутри `<Map>` через `MapContext` или автономно через props и события `@zoom-in` / `@zoom-out`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapControlZoomExpose } from \'@dxtmisha/constructor/MapControlZoom\''
  ],
  render: `
    <DesignComponent v-bind="args" :zoom="args.zoom ?? 12" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'group')
  `,
  stories: [
    {
      id: 'MapControlZoomDirectionAndLevel',
      name: {
        en: 'Direction and numeric zoom level',
        ru: 'Направление и индикатор масштаба'
      },
      propsName: ['direction', 'showLevel', 'zoom', 'step'],
      setup: `
      const currentZoom = ref(12)
      const onZoomChange = (nextZoom: number) => {
        currentZoom.value = nextZoom
      }
      return { currentZoom, onZoomChange }
      `,
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">vertical + showLevel</div>
            <DesignComponent
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="vertical"
              data-testid="zoom-vertical"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">horizontal + step=2</div>
            <DesignComponent
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              :step="2"
              show-level
              direction="horizontal"
              data-testid="zoom-horizontal"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const vertical = canvas.getByTestId('zoom-vertical')
const horizontal = canvas.getByTestId('zoom-horizontal')
await expect(horizontal).toHaveClass('design-component--direction--horizontal')
const buttons = vertical.querySelectorAll<HTMLButtonElement>('button')
await step('Zoom in by 1 via vertical control', async () => {
  await userEvent.click(buttons[0])
})
await expect(vertical.querySelector('.design-component__level')).toHaveTextContent('13')
await step('Zoom out by 1 via vertical control', async () => {
  await userEvent.click(buttons[1])
})
await expect(vertical.querySelector('.design-component__level')).toHaveTextContent('12')
      `
    },
    {
      id: 'MapControlZoomTestLimitsAndSlots',
      name: {
        en: 'Test: Min/max boundary clamping, disabled state, slots, and expose',
        ru: 'Тест: Границы min/max, отключённое состояние, слоты и expose'
      },
      propsName: ['minZoom', 'maxZoom', 'disabled'],
      setup: `
      const zoomReference = ref<MapControlZoomExpose>()
      const emittedZoom = ref(10)
      const onZoomIn = (nextZoom: number) => {
        emittedZoom.value = nextZoom
      }
      const runExpose = () => {
        zoomReference.value?.zoomIn()
      }
      return { zoomReference, emittedZoom, onZoomIn, runExpose }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent :zoom="20" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-max" />
          <DesignComponent :zoom="0" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-min" />
          <DesignComponent :zoom="10" disabled data-testid="zoom-disabled" />
          <DesignComponent ref="zoomReference" :zoom="10" show-level data-testid="zoom-slotted" @zoom-in="onZoomIn">
            <template #level="{ zoom }">
              <span data-testid="zoom-slot-level">Z{{ zoom }}</span>
            </template>
          </DesignComponent>
          <button type="button" class="wiki-storybook-button" data-testid="zoom-run-expose" @click="runExpose">
            Call zoomIn()
          </button>
          <span class="wiki-storybook-card" data-testid="zoom-expose-value">{{ emittedZoom }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const maxButtons = canvas.getByTestId('zoom-at-max').querySelectorAll<HTMLButtonElement>('button')
const minButtons = canvas.getByTestId('zoom-at-min').querySelectorAll<HTMLButtonElement>('button')
await expect(maxButtons[0]).toBeDisabled()
await expect(maxButtons[1]).not.toBeDisabled()
await expect(minButtons[0]).not.toBeDisabled()
await expect(minButtons[1]).toBeDisabled()
await expect(canvas.getByTestId('zoom-disabled')).toHaveClass('design-component--disabled')
await expect(canvas.getByTestId('zoom-slot-level')).toHaveTextContent('Z10')
await userEvent.click(canvas.getByTestId('zoom-run-expose'))
await expect(canvas.getByTestId('zoom-expose-value')).toHaveTextContent('11')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapControlZoom'} type={'mapControlZoom'}/>

<StorybookDescriptions componentName={'MapControlZoom'} type={'directionAndLevel'}/>
<Canvas of={Component.MapControlZoomDirectionAndLevel}/>
    `,
    events: `
<StorybookDescriptions componentName={'MapControlZoom'} type={'event.zoomIn'}/>
<StorybookDescriptions componentName={'MapControlZoom'} type={'event.zoomOut'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :zoom="12" show-level />
</div>
    `,
    description: 'Accessible zoom-in / zoom-out control group with min/max boundary clamping, optional numeric zoom readout, vertical/horizontal layouts, and automatic MapContext integration.'
  }
}
