import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapControlMapType component properties and stories.
 *
 * Описания свойств и историй компонента MapControlMapType.
 */
export const wikiDescriptionsMapControlMapType: StorybookComponentsDescriptionItem = {
  name: 'MapControlMapType',
  description: {
    en: 'Custom base map layer switcher supporting roadmap, satellite, hybrid, and terrain in compact menu dropdown or inline toggle-button mode',
    ru: 'Пользовательский переключатель базовых слоёв карты (схема, спутник, гибрид, рельеф) в формате компактного меню или ряда кнопок-переключателей'
  },
  possibilities: {
    en: [
      'switches between `roadmap`, `satellite`, `hybrid`, and `terrain` base map layers',
      'two presentation modes: compact `menu` dropdown or inline `buttons` group (`horizontal` / `vertical`)',
      'two-way `v-model:mapType`, `@change` event, and automatic `MapContext` synchronization',
      'custom `#trigger` and `#option` scoped slots and imperative `getMapType()` / `setMapType()` expose API'
    ],
    ru: [
      'переключение слоёв `roadmap`, `satellite`, `hybrid` и `terrain`',
      'два режима отображения: компактное меню `menu` или группа кнопок `buttons` (`horizontal` / `vertical`)',
      'двусторонняя привязка `v-model:mapType`, событие `@change` и синхронизация с `MapContext`',
      'слоты `#trigger` и `#option`, а также методы `getMapType()` / `setMapType()`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapType } from \'@dxtmisha/maps\'',
    'import type { MapControlMapTypeExpose } from \'@dxtmisha/constructor/MapControlMapType\''
  ],
  render: `
    <DesignComponent v-bind="args" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'group')
  `,
  stories: [
    {
      id: 'MapControlMapTypeModes',
      name: {
        en: 'Presentation modes (menu and buttons)',
        ru: 'Режимы отображения (menu и buttons)'
      },
      propsName: ['mode', 'direction', 'types'],
      setup: `
      const activeType = ref<MapType>('roadmap')
      const onChange = (nextType: MapType) => {
        activeType.value = nextType
      }
      return { activeType, onChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: menu</div>
              <DesignComponent
                v-model:map-type="activeType"
                mode="menu"
                data-testid="map-type-menu"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (horizontal)</div>
              <DesignComponent
                v-model:map-type="activeType"
                mode="buttons"
                direction="horizontal"
                data-testid="map-type-buttons-h"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (vertical)</div>
              <DesignComponent
                v-model:map-type="activeType"
                mode="buttons"
                direction="vertical"
                :types="['roadmap', 'satellite']"
                data-testid="map-type-buttons-v"
                @change="onChange"
              />
            </div>
          </div>
          <span class="wiki-storybook-card" data-testid="map-type-active">{{ activeType }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const horizontalButtons = canvas.getByTestId('map-type-buttons-h').querySelectorAll<HTMLButtonElement>('button')
await expect(horizontalButtons.length).toBe(4)
await expect(canvas.getByTestId('map-type-buttons-v')).toHaveClass('design-component--direction--vertical')
await step('Switch base layer to satellite via buttons mode', async () => {
  await userEvent.click(horizontalButtons[1])
})
await expect(canvas.getByTestId('map-type-active')).toHaveTextContent('satellite')
await expect(horizontalButtons[1]).toHaveAttribute('aria-pressed', 'true')
      `
    },
    {
      id: 'MapControlMapTypeTestSelectionAndSlots',
      name: {
        en: 'Test: Disabled state, custom option slot, and expose API',
        ru: 'Тест: Отключённое состояние, слот option и expose API'
      },
      propsName: ['disabled', 'mode'],
      setup: `
      const switcherReference = ref<MapControlMapTypeExpose>()
      const currentType = ref<MapType>('roadmap')
      const setTerrain = () => {
        switcherReference.value?.setMapType('terrain')
      }
      return { switcherReference, currentType, setTerrain }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="switcherReference"
            v-model:map-type="currentType"
            mode="buttons"
            data-testid="map-type-slotted"
          >
            <template #option="{ label, selected }">
              <span>{{ selected ? '[' + label + ']' : label }}</span>
            </template>
          </DesignComponent>
          <DesignComponent mode="buttons" disabled data-testid="map-type-disabled" />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="map-type-set-terrain" @click="setTerrain">
              setMapType("terrain")
            </button>
            <span class="wiki-storybook-card" data-testid="map-type-expose-out">{{ currentType }}</span>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('map-type-disabled')).toHaveClass('design-component--disabled')
await userEvent.click(canvas.getByTestId('map-type-set-terrain'))
await expect(canvas.getByTestId('map-type-expose-out')).toHaveTextContent('terrain')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapControlMapType'} type={'mapControlMapType'}/>

<StorybookDescriptions componentName={'MapControlMapType'} type={'modes'}/>
<Canvas of={Component.MapControlMapTypeModes}/>
    `,
    events: `
<StorybookDescriptions componentName={'MapControlMapType'} type={'event.change'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent mode="buttons" />
</div>
    `,
    description: 'Accessible base map layer switcher (roadmap, satellite, hybrid, terrain) supporting dropdown menu and inline button modes.'
  }
}
