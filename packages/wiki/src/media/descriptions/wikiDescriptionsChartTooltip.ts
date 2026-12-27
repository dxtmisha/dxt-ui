import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChartTooltip component properties
 *
 * Описания свойств компонента ChartTooltip
 */
export const wikiDescriptionsChartTooltip: StorybookComponentsDescriptionItem = {
  name: 'ChartTooltip',
  description: {
    en: 'Accessible live-region floating tooltip anchored by pixel coordinates without teleport',
    ru: 'Доступная всплывающая подсказка с областью живого обновления без teleport'
  },
  possibilities: {
    en: [
      'role="status" polite live region with aria-hidden on closed body',
      'pixel coordinate positioning with non-finite guards',
      'horizontal (x) and vertical (y) offset direction',
      'open and disabled overrides',
      'default and item scoped slots'
    ],
    ru: [
      'role="status" polite и aria-hidden для закрытого тела',
      'позиционирование по пикселям с защитой от неконечных чисел',
      'смещение по направлению x и y',
      'переопределения open и disabled',
      'пользовательские слоты default и item'
    ]
  },
  import: [
    'import type { ChartTooltipItem } from \'@dxtmisha/constructor/ChartTooltip\''
  ],
  render: `
    <div style="position: relative; width: 320px; height: 140px;">
      <DesignComponent
        v-bind="args"
        :x="args.x ?? 160"
        :y="args.y ?? 90"
        :items="args.items ?? [{ name: 'revenue', seriesLabel: 'Revenue', label: '1,234', palette: 'blue' }]"
      />
    </div>
  `,
  play: `
const component = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'status')
await expect(component).toHaveAttribute('aria-live', 'polite')
await expect(component).toHaveClass('design-component--open')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'ChartTooltipDirection',
      name: {
        en: 'Direction offset',
        ru: 'Смещение по направлению'
      },
      propsName: ['direction', 'x', 'y', 'items'],
      setup: `
      const sampleItems: ChartTooltipItem[] = [
        { name: 'revenue', seriesLabel: 'Revenue', label: '420', palette: 'blue' }
      ]
      return { sampleItems }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <DesignComponent
              data-testid="tooltip-dir-x"
              direction="x"
              :x="140"
              :y="100"
              :items="sampleItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <DesignComponent
              data-testid="tooltip-dir-y"
              direction="y"
              :x="80"
              :y="70"
              :items="sampleItems"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="tooltip-dir-x"]')).toHaveClass('design-component--direction--x')
await expect(canvasElement.querySelector('[data-testid="tooltip-dir-y"]')).toHaveClass('design-component--direction--y')
      `
    },
    {
      id: 'ChartTooltipOpenAndDisabled',
      name: {
        en: 'Visibility and disabled state',
        ru: 'Видимость и отключённое состояние'
      },
      propsName: ['open', 'disabled', 'x', 'y', 'items'],
      setup: `
      const stateItems: ChartTooltipItem[] = [
        { name: 'profit', seriesLabel: 'Profit', label: '99', palette: 'green' }
      ]
      return { stateItems }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">open: false</div>
            <DesignComponent
              data-testid="tooltip-closed"
              :open="false"
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">disabled: true</div>
            <DesignComponent
              data-testid="tooltip-disabled"
              :open="true"
              disabled
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
        </div>
      `,
      play: `
const closed = canvasElement.querySelector('[data-testid="tooltip-closed"]')
const disabled = canvasElement.querySelector('[data-testid="tooltip-disabled"]')
await expect(closed).not.toHaveClass('design-component--open')
await expect(closed?.querySelector('.design-component__body')).toHaveAttribute('aria-hidden', 'true')
await expect(disabled).not.toHaveClass('design-component--open')
await expect(disabled?.querySelector('.design-component__body')).toHaveAttribute('aria-hidden', 'true')
      `
    },
    {
      id: 'ChartTooltipCustomSlots',
      name: {
        en: 'Custom body and item slots',
        ru: 'Пользовательские слоты тела и элемента'
      },
      propsName: ['x', 'y', 'items'],
      setup: `
      const slotItems: ChartTooltipItem[] = [
        { name: 'sales', seriesLabel: 'Sales', label: '550', palette: 'teal' }
      ]
      return { slotItems }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">default slot</div>
            <DesignComponent
              data-testid="tooltip-slot-default"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #default="{ items }">
                <span class="custom-default-tip">Items: {{ items.length }}</span>
              </template>
            </DesignComponent>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">item slot</div>
            <DesignComponent
              data-testid="tooltip-slot-item"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #item="{ item }">
                <span class="custom-item-tip">{{ item.seriesLabel }} = {{ item.label }}</span>
              </template>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="tooltip-slot-default"] .custom-default-tip')).toHaveTextContent('Items: 1')
await expect(canvasElement.querySelector('[data-testid="tooltip-slot-item"] .custom-item-tip')).toHaveTextContent('Sales = 550')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'ChartTooltipTestBoundaries',
      name: {
        en: 'Test: Non-finite coordinates and empty items',
        ru: 'Тест: Неконечные координаты и пустой список'
      },
      propsName: ['x', 'y', 'items', 'open'],
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">NaN coordinate</div>
            <DesignComponent
              data-testid="tooltip-test-nan"
              :x="Number.NaN"
              :y="50"
              :items="[{ name: 's1', label: '10' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty items</div>
            <DesignComponent
              data-testid="tooltip-test-empty"
              :x="50"
              :y="50"
              :items="[]"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="tooltip-test-nan"]')).not.toHaveClass('design-component--open')
await expect(canvasElement.querySelector('[data-testid="tooltip-test-empty"]')).not.toHaveClass('design-component--open')
await expect(canvasElement.querySelector('[data-testid="tooltip-test-empty"] .design-component__body')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChartTooltip'} type={'chartTooltip'}/>

<StorybookDescriptions componentName={'ChartTooltip'} type={'direction'}/>
<Canvas of={Component.ChartTooltipDirection}/>

<StorybookDescriptions componentName={'ChartTooltip'} type={'openAndDisabled'}/>
<Canvas of={Component.ChartTooltipOpenAndDisabled}/>
    `,
    slots: `
<StorybookDescriptions componentName={'ChartTooltip'} type={'customSlots'}/>
<Canvas of={Component.ChartTooltipCustomSlots}/>
    `
  },
  ai: {
    render: `
<div :class="classDemo.item" style="position: relative; width: 220px; height: 100px;">
  <DesignComponent v-bind="args" :x="110" :y="70" :items="[{ name: 's1', seriesLabel: 'Sales', label: '420', palette: 'blue' }]"/>
</div>
    `,
    description: 'Accessible floating tooltip (role="status", aria-live="polite") positioned by x/y pixels without teleport. Supports direction (x|y), open/disabled overrides, and default/item slots.'
  }
}
