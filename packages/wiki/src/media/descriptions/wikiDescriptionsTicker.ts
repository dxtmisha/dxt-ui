import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Ticker component properties
 *
 * Описания свойств компонента Ticker
 */
export const wikiDescriptionsTicker: StorybookComponentsDescriptionItem = {
  name: 'Ticker',
  description: {
    en: 'Moving line of news that can be stopped',
    ru: 'Бегущая строка новостей с возможностью остановки'
  },
  possibilities: {
    en: [
      'label before the news',
      'pause by button, hover and focus',
      'duration of a run',
      'respects reduced motion',
      'skeleton state'
    ],
    ru: [
      'метка перед новостями',
      'пауза кнопкой, наведением и фокусом',
      'длительность прохода',
      'учитывает уменьшенное движение',
      'состояние скелетона'
    ]
  },
  render: `
<DesignComponent v-bind="args" label="Breaking" :list="[{ label: 'Bridge is open', href: '#bridge' }, { label: 'Rate is unchanged' }]"/>
      `,
  play: `
await expect(canvasElement.querySelector('.design-component')).toHaveAttribute('role', 'region')
await expect(canvasElement.querySelectorAll('.design-component__list')).toHaveLength(2)
await expect(canvasElement.querySelector('.design-component__list[aria-hidden="true"]')).toHaveAttribute('aria-hidden')
      `,
  import: [
    'import { ref } from \'vue\''
  ],
  stories: [
    {
      id: 'TickerSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :list="[{ label: 'News' }]">
  <template #label>Live</template>
  <template #item="{ label }">● {{ label }}</template>
</DesignComponent>
</div>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__label')).toHaveTextContent('Live')
await expect(canvasElement.querySelector('.design-component__item')).toHaveTextContent('● News')
      `
    },
    {
      id: 'TickerEventPaused',
      name: {
        en: 'Event update:paused',
        ru: 'Событие update:paused'
      },
      setup: `
const paused = ref('false')
const onPaused = (value: boolean) => {
  paused.value = String(value)
}
return { paused, onPaused }
      `,
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :list="[{ label: 'News' }]" @update:paused="onPaused"/>
<div class="wiki-storybook-card" data-testid="result">{{ paused }}</div>
</div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))
await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('true'))
await expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--paused')
await expect(canvas.getByRole('button', { name: 'Play' })).toBeInTheDocument()
      `
    },
    {
      id: 'TickerTestOptions',
      name: {
        en: 'Test: Duration, hidden button and dangerous address',
        ru: 'Тест: длительность, скрытая кнопка и опасный адрес'
      },
      template: `
<div class="wiki-storybook-flex-column">
<DesignComponent :list="[{ label: 'News', href: 'javascript:void(0)' }]" :duration="5" control-hide/>
</div>
      `,
      play: `
const component = canvasElement.querySelector('.design-component') as HTMLElement
await expect(component.style.getPropertyValue('--sys-duration')).toBe('5s')
await expect(component.querySelector('button')).toBeNull()
await expect(component.querySelector('a')).toBeNull()
      `
    },
    {
      id: 'TickerTestSkeleton',
      name: {
        en: 'Test: Skeleton state',
        ru: 'Тест: состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignSkeleton :active="true">
            <div data-testid="skeleton"><DesignComponent :list="[{ label: 'News' }]" is-skeleton/></div>
          </DesignSkeleton>
          <div data-testid="ready"><DesignComponent :list="[{ label: 'News' }]"/></div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Ticker'} type={'ticker'}/>

<StorybookDescriptions componentName={'Ticker'} type={'slots'}/>
<Canvas of={Component.TickerSlots}/>

<StorybookDescriptions componentName={'Ticker'} type={'event.updatePaused'}/>
<Canvas of={Component.TickerEventPaused}/>
    `
  },
  ai: {
    description: 'Moving line of news that can be stopped'
  }
}
