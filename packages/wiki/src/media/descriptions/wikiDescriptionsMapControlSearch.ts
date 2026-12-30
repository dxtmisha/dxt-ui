import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for MapControlSearch component properties and stories.
 *
 * Описания свойств и историй компонента MapControlSearch.
 */
export const wikiDescriptionsMapControlSearch: StorybookComponentsDescriptionItem = {
  name: 'MapControlSearch',
  description: {
    en: 'Map place search control powered by InputPlace that automatically connects to parent Map to fly to selected locations and manage a search result marker',
    ru: 'Контрол поиска мест на карте на базе InputPlace с автоматическим подключением к родительскому Map, перелётом камеры и управлением маркером результата'
  },
  possibilities: {
    en: [
      'embeds `InputPlace` with automatic inheritance of parent `Map` provider, country code, disabled state, and center bias',
      'smoothly flies map camera (`flyTo`) to selected place coordinates with smart zoom by `placeType` or explicit `zoom`',
      'automatically registers a temporary search result marker (`showMarker`) and cleans it up on clear or unmount',
      'supports custom `#default` slot presentation, `clear()`/`focus()`/`blur()`/`search()` expose API, and standalone or auto `Map` `showSearch` usage'
    ],
    ru: [
      'встраивает `InputPlace` с автоматическим наследованием провайдера, кода страны, состояния `disabled` и центра карты',
      'плавно переносит камеру (`flyTo`) к найденным координатам с автоматическим подбором масштаба или явным `zoom`',
      'автоматически ставит временный маркер результата (`showMarker`) и удаляет его при очистке или размонтировании',
      'поддерживает слот `#default`, императивный API (`clear()`, `focus()`, `blur()`, `search()`) и автоматический режим `showSearch` в `Map`'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { MapControlSearchExpose } from \'@dxtmisha/constructor/MapControlSearch\''
  ],
  render: `
    <DesignComponent v-bind="args" :placeholder="args.placeholder ?? 'Search on map'" />
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'search')
  `,
  stories: [
    {
      id: 'MapControlSearchStates',
      name: {
        en: 'Search input and states',
        ru: 'Поле поиска и состояния'
      },
      propsName: ['placeholder', 'disabled', 'clearable'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">default</div>
            <DesignComponent placeholder="Search places, streets, cities..." data-testid="search-default" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled</div>
            <DesignComponent placeholder="Disabled search" disabled data-testid="search-disabled" />
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('search-default')).toHaveAttribute('role', 'search')
await expect(canvas.getByTestId('search-disabled')).toHaveClass('design-component--disabled')
      `
    },
    {
      id: 'MapControlSearchTestSlotAndExpose',
      name: {
        en: 'Test: Custom default slot and clear expose method',
        ru: 'Тест: Пользовательский слот default и метод clear()'
      },
      propsName: ['placeholder', 'moveMap', 'showMarker'],
      setup: `
      const searchReference = ref<MapControlSearchExpose>()
      const clearedCount = ref(0)
      const handleClear = () => {
        clearedCount.value += 1
      }
      const triggerClear = () => {
        searchReference.value?.clear()
      }
      return { searchReference, clearedCount, handleClear, triggerClear }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent
            ref="searchReference"
            placeholder="Custom slot search"
            data-testid="search-slotted"
            @clear="handleClear"
          >
            <template #default="{ clear }">
              <button type="button" class="wiki-storybook-button" data-testid="search-slot-clear" @click="clear">
                Reset Search
              </button>
            </template>
          </DesignComponent>
          <button type="button" class="wiki-storybook-button" data-testid="search-expose-clear" @click="triggerClear">
            clear()
          </button>
          <span class="wiki-storybook-card" data-testid="search-clear-count">{{ clearedCount }}</span>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByTestId('search-slot-clear'))
await expect(canvas.getByTestId('search-clear-count').textContent?.trim()).toBe('1')
await userEvent.click(canvas.getByTestId('search-expose-clear'))
await expect(canvas.getByTestId('search-clear-count').textContent?.trim()).toBe('2')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'MapControlSearch'} type={'mapControlSearch'}/>

<StorybookDescriptions componentName={'MapControlSearch'} type={'states'}/>
<Canvas of={Component.MapControlSearchStates}/>
    `,
    events: `
<StorybookDescriptions componentName={'MapControlSearch'} type={'event.select'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item">
  <DesignComponent placeholder="Search on map" />
</div>
    `,
    description: 'Map place search control powered by InputPlace that integrates with parent Map via MapContext for instant fly-to navigation and temporary result marker management.'
  }
}
