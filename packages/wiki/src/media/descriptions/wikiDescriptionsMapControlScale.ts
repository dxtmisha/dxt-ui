import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapControlScale component properties and stories.
 *
 * Описания свойств и историй компонента MapControlScale.
 */
export const wikiDescriptionsMapControlScale: StorybookComponentsDescriptionItem = {
  name: 'MapControlScale',
  description: {
    en: 'Geodesic map scale bar computing localized metric or imperial distance steps dynamically from latitude and zoom level',
    ru: 'Геодезическая линейка масштаба карты, вычисляющая локализованные метрические или имперские отрезки расстояния по широте и уровню масштаба'
  },
  possibilities: {
    en: [
      'accurate Web Mercator geodesic meters-per-pixel math based on `latitude` and `zoom`',
      'metric (`m` / `km`) and imperial (`ft` / `mi`) localized formatting via `GeoIntl.unit`',
      'configurable `maxWidth` with automatic CSS custom property bar sizing',
      'reads live `center.latitude` and `zoom` from ancestor `Map` or accepts explicit props'
    ],
    ru: [
      'точный геодезический расчёт метров на пиксель для Web Mercator по `latitude` и `zoom`',
      'локализация метрических (`м` / `км`) и имперских (`футы` / `мили`) единиц через `GeoIntl.unit`',
      'настраиваемая максимальная ширина `maxWidth` с обновлением CSS-переменной',
      'автоматически читает широту и масштаб из родительского `Map` или принимает явные props'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapControlScaleExpose } from \'@dxtmisha/constructor/MapControlScale\''
  ],
  render: `
    <DesignComponent v-bind="args" :latitude="args.latitude ?? 16.0544" :zoom="args.zoom ?? 13" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component?.querySelector('.design-component__bar')).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'MapControlScaleUnits',
      name: {
        en: 'Units and zoom responsiveness',
        ru: 'Единицы измерения и реакция на масштаб'
      },
      propsName: ['unit', 'zoom', 'latitude', 'maxWidth'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=14</div>
            <DesignComponent unit="metric" :latitude="16.0544" :zoom="14" data-testid="scale-metric-14" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=8</div>
            <DesignComponent unit="metric" :latitude="55.7558" :zoom="8" data-testid="scale-metric-8" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">imperial z=14</div>
            <DesignComponent unit="imperial" :latitude="40.7128" :zoom="14" data-testid="scale-imperial-14" />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('scale-metric-14').querySelector('.design-component__label')?.textContent?.trim()).toBeTruthy()
await expect(canvas.getByTestId('scale-metric-8').querySelector('.design-component__label')?.textContent?.trim()).toBeTruthy()
await expect(canvas.getByTestId('scale-imperial-14').querySelector('.design-component__label')?.textContent?.trim()).toBeTruthy()
      `
    },
    {
      id: 'MapControlScaleTestSlotAndExpose',
      name: {
        en: 'Test: Scoped default slot, maxWidth, and getScale() expose',
        ru: 'Тест: Слот default, maxWidth и метод getScale()'
      },
      propsName: ['maxWidth', 'unit'],
      setup: `
      const scaleReference = ref<MapControlScaleExpose>()
      const inspectedWidth = ref('')
      const readScale = () => {
        const metrics = scaleReference.value?.getScale()
        inspectedWidth.value = metrics ? String(metrics.widthPixels) + 'px' : ''
      }
      return { scaleReference, inspectedWidth, readScale }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
            ref="scaleReference"
            unit="metric"
            :latitude="0"
            :zoom="12"
            :max-width="140"
            data-testid="scale-slotted"
          >
            <template #default="{ label, widthPixels }">
              <span data-testid="scale-slot-text">{{ label }} ({{ widthPixels }}px)</span>
            </template>
          </DesignComponent>
          <button type="button" class="wiki-storybook-button" data-testid="scale-read-button" @click="readScale">
            getScale()
          </button>
          <span class="wiki-storybook-card" data-testid="scale-width-out">{{ inspectedWidth }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('scale-slot-text').textContent).toContain('px')
await userEvent.click(canvas.getByTestId('scale-read-button'))
await expect(canvas.getByTestId('scale-width-out').textContent).toContain('px')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapControlScale'} type={'mapControlScale'}/>

<StorybookDescriptions componentName={'MapControlScale'} type={'unitsAndZoom'}/>
<Canvas of={Component.MapControlScaleUnits}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent :latitude="16.0544" :zoom="13" unit="metric" />
</div>
    `,
    description: 'Live geodesic map scale bar supporting metric and imperial units, latitude/zoom projection math, maxWidth snapping, and MapContext integration.'
  }
}
