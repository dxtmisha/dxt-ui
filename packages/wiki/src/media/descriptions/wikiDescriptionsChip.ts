import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Chip component properties
 *
 * Описания свойств компонента Chip
 */
export const wikiDescriptionsChip: StorybookComponentsDescriptionItem = {
  name: 'Chip',
  description: {
    en: 'Compact element that represents an input, attribute, or action',
    ru: 'Компактный элемент, представляющий ввод, атрибут или действие'
  },
  possibilities: {
    en: [
      'selectable state for user interaction',
      'disabled, focus, and readonly state support',
      'customizable styling through design tokens',
      'icon and progress indicator support for enhanced visual representation',
      'adaptive behavior (`iconAlways`, `block`, `auto`) and container queries'
    ],
    ru: [
      'выбираемое состояние для взаимодействия пользователя',
      'поддержка состояний disabled, focus и readonly',
      'настраиваемая стилизация через токены дизайна',
      'поддержка иконок и индикатора прогресса для улучшенного визуального представления',
      'адаптивное поведение (`iconAlways`, `block`, `auto`) и container queries'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { ChipExpose } from \'@dxtmisha/constructor/Chip\''
  ],
  render: `
    <DesignComponent v-bind="args" />
  `,
  play: `
const chipElement = canvasElement.querySelector('.design-component')
await expect(chipElement).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'ChipInput',
      name: {
        en: 'Input',
        ru: 'Ввод (input)'
      },
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent>Chip</DesignComponent>
          <DesignComponent input>Tag</DesignComponent>
          <DesignComponent input icon="person">Contact</DesignComponent>
          <DesignComponent input selected icon="tag">Keyword</DesignComponent>
        </div>
      `,
      propsName: 'input'
    },
    {
      id: 'ChipAssistive',
      name: {
        en: 'Assistive',
        ru: 'Вспомогательные (assistive)'
      },
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent>Chip</DesignComponent>
          <DesignComponent assistive>Chip</DesignComponent>
          <DesignComponent assistive icon="lightbulb">Suggestion</DesignComponent>
          <DesignComponent assistive selected icon="check">Recommended</DesignComponent>
        </div>
      `,
      propsName: 'assistive'
    },
    {
      id: 'ChipAdaptive',
      name: {
        en: 'Adaptive',
        ru: 'Адаптивные'
      },
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <DesignComponent data-testid="chip-adaptive-default" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive</div>
            <DesignComponent data-testid="chip-adaptive-block" adaptive="block" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center wiki-storybook-container">
            <div class="wiki-storybook-item__label">Container</div>
            <DesignComponent data-testid="chip-adaptive-icon" adaptive="iconAlways" icon="star" label="Chip" aria-label="Star"/>
          </div>
        </div>
      `,
      propsName: 'adaptive',
      play: `
await expect(canvasElement.querySelector('[data-testid="chip-adaptive-default"]')).toBeInTheDocument()
await expect(canvasElement.querySelector('[data-testid="chip-adaptive-block"]')).toHaveClass('design-component--adaptive--block')
await expect(canvasElement.querySelector('[data-testid="chip-adaptive-icon"]')).toHaveClass('design-component--adaptive--iconAlways')
      `
    },
    {
      id: 'ChipSkeleton',
      name: {
        en: 'Skeleton',
        ru: 'Скелетон'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true">
          <DesignComponent data-testid="chip-skeleton" isSkeleton>Chip</DesignComponent>
        </DesignSkeleton>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="chip-skeleton"]')).toBeInTheDocument()
      `
    },

    {
      id: 'ChipReadExpose',
      name: {
        en: 'Read the current value and detail',
        ru: 'Чтение текущего значения и данных'
      },
      setup: `
      const chipReference = ref<ChipExpose>()
      const chipValue = ref<string | number>('filter')
      const output = ref('')
      const inspectChip = () => {
        output.value = JSON.stringify({
          value: chipReference.value?.getValue?.(),
          detail: chipReference.value?.getDetail?.()
        })
      }
      return { chipReference, chipValue, output, inspectChip }
      `,
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent ref="chipReference" :value="chipValue" :detail="{ active: chipValue === 0 }" label="Filter"/>
          <button type="button" class="wiki-storybook-button" data-testid="chip-update" @click="chipValue = 0">Update filter</button>
          <button type="button" class="wiki-storybook-button" data-testid="chip-inspect" @click="inspectChip">Inspect filter</button>
          <output data-testid="chip-exposed">{{ output }}</output>
        </div>
      `.trim(),
      play: `
const canvas = within(canvasElement)
const inspect = canvas.getByTestId('chip-inspect')
await userEvent.click(inspect)
await expect(canvas.getByTestId('chip-exposed')).toHaveTextContent('{"value":"filter","detail":{"active":false}}')
await userEvent.click(canvas.getByTestId('chip-update'))
await userEvent.click(inspect)
await expect(canvas.getByTestId('chip-exposed')).toHaveTextContent('{"value":0,"detail":{"active":true}}')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only)
    // =========================================================================
    {
      id: 'ChipTestStatesAndCombinations',
      name: {
        en: 'Test: States, icons, tags and combined props',
        ru: 'Тест: Состояния, иконки, теги и комбинации свойств'
      },
      propsName: ['disabled', 'selected', 'readonly', 'focus', 'loading', 'inverse', 'grid', 'textAlign', 'icon', 'iconTrailing', 'tag'],
      template: `
        <div class="wiki-storybook-flex">
          <DesignComponent data-testid="chip-default-span" label="Default" icon="home" icon-trailing="close" />
          <DesignComponent data-testid="chip-disabled-selected" label="Disabled Selected" disabled selected />
          <DesignComponent data-testid="chip-readonly" label="Readonly" readonly focus />
          <DesignComponent data-testid="chip-loading" label="Loading" :loading="{ visible: true }" inverse />
          <DesignComponent data-testid="chip-grid" label="Grid" grid text-align="center" />
          <DesignComponent data-testid="chip-button" label="Native Button" tag="button" type="submit" />
          <DesignComponent data-testid="chip-anchor" tag="a" href="/" label-id="chip-link-label" aria-label="All filters">Filters</DesignComponent>
          <DesignComponent data-testid="chip-hidden-icons" :icon="{ icon: 'star' }" :icon-trailing="{ icon: 'close' }" icon-hide/>
          <DesignComponent data-testid="chip-trailing-turn" icon="star" icon-trailing="expand_more" icon-turn icon-trailing-turn-only/>
          <DesignComponent data-testid="chip-leading-dir" icon="arrow_forward" icon-dir icon-palette :icon-attrs="{ title: 'Direction' }"/>
          <DesignComponent data-testid="chip-trailing-dir" icon="star" icon-trailing="arrow_forward" icon-dir icon-trailing-dir-only icon-trailing-palette/>
          <DesignComponent data-testid="chip-zero" :label="0" :value="0" />
        </div>
      `,
      play: `
const defaultSpan = canvasElement.querySelector('[data-testid="chip-default-span"]')
const disabledSelected = canvasElement.querySelector('[data-testid="chip-disabled-selected"]')
const readonlyChip = canvasElement.querySelector('[data-testid="chip-readonly"]')
const loadingChip = canvasElement.querySelector('[data-testid="chip-loading"]')
const gridChip = canvasElement.querySelector('[data-testid="chip-grid"]')
const buttonChip = canvasElement.querySelector('[data-testid="chip-button"]')
const zeroChip = canvasElement.querySelector('[data-testid="chip-zero"]')

await expect(defaultSpan?.tagName).toBe('SPAN')
await expect(defaultSpan).toHaveAttribute('role', 'button')
await expect(defaultSpan).toHaveAttribute('tabindex', '0')

await expect(disabledSelected).toHaveClass('design-component--disabled')
await expect(disabledSelected).toHaveClass('design-component--selected')
await expect(disabledSelected).toHaveAttribute('aria-disabled', 'true')

await expect(readonlyChip).toHaveClass('design-component--readonly')
await expect(readonlyChip).toHaveClass('design-component--focus')

await expect(loadingChip).toHaveClass('design-component--inverse')
await expect(loadingChip).toHaveAttribute('aria-disabled', 'true')
await expect(gridChip).toHaveClass('design-component--grid')
await expect(gridChip).toHaveClass('design-component--textAlign--center')
await expect(buttonChip?.tagName).toBe('BUTTON')
await expect(buttonChip).toHaveAttribute('type', 'submit')
const link = canvasElement.querySelector('[data-testid="chip-anchor"]')
await expect(link?.tagName).toBe('A')
await expect(link).toHaveAttribute('href', '/')
await expect(link).toHaveAccessibleName('All filters')
await expect(link?.querySelector('#chip-link-label')).toHaveTextContent('Filters')
const hiddenIcons = canvasElement.querySelector('[data-testid="chip-hidden-icons"]')
await expect(hiddenIcons?.querySelector('[data-event-type="icon"]')?.className).toMatch(/--hide(?: |$)/)
const trailingTurn = canvasElement.querySelector('[data-testid="chip-trailing-turn"]')
await expect(trailingTurn?.querySelector('[data-event-type="icon"]')?.className).not.toMatch(/--turn(?: |$)/)
await expect(trailingTurn?.querySelector('[data-event-type="icon-trailing"]')?.className).toMatch(/--turn(?: |$)/)
const leadingDirection = canvasElement.querySelector('[data-testid="chip-leading-dir"] [data-event-type="icon"]')
await expect(leadingDirection?.className).toMatch(/--dir(?: |$)/)
await expect(leadingDirection?.className).toMatch(/--asPalette(?: |$)/)
await expect(leadingDirection).toHaveAttribute('title', 'Direction')
const trailingDirection = canvasElement.querySelector('[data-testid="chip-trailing-dir"]')
await expect(trailingDirection?.querySelector('[data-event-type="icon"]')?.className).not.toMatch(/--dir(?: |$)/)
const trailingIcon = trailingDirection?.querySelector('[data-event-type="icon-trailing"]')
await expect(trailingIcon?.className).toMatch(/--dir(?: |$)/)
await expect(trailingIcon?.className).toMatch(/--asPalette(?: |$)/)
await expect(zeroChip).toHaveTextContent('0')
await expect(zeroChip).toHaveAttribute('data-value', '0')
      `
    },
    {
      id: 'ChipTestEvents',
      name: {
        en: 'Test: Click events and disabled guard',
        ru: 'Тест: События клика и защита disabled'
      },
      propsName: ['value', 'index', 'detail', 'disabled'],
      setup: `
      const lastClicked = ref('none')
      const clickCount = ref(0)
      const onClick = () => {
        clickCount.value++
      }
      const onClickLite = (payload: { value?: unknown, detail?: Record<string, unknown> }) => {
        lastClicked.value = JSON.stringify({ value: payload.value, detail: payload.detail })
      }
      return { lastClicked, clickCount, onClick, onClickLite }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <DesignComponent data-testid="chip-click-active" label="Active" :index="9" :detail="{ selected: true }" @click="onClick" @click-lite="onClickLite" />
            <DesignComponent data-testid="chip-click-zero" label="Zero" :value="0" :index="9" @click="onClick" @click-lite="onClickLite" />
            <DesignComponent data-testid="chip-click-disabled" label="Disabled" value="blocked" disabled @click="onClick" @click-lite="onClickLite" />
          </div>
          <output data-testid="chip-last-clicked">{{ lastClicked }}</output>
          <output data-testid="chip-click-count">{{ clickCount }}</output>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const activeChip = canvas.getByTestId('chip-click-active')
const disabledChip = canvas.getByTestId('chip-click-disabled')
await userEvent.click(activeChip)
await expect(canvas.getByTestId('chip-last-clicked')).toHaveTextContent('{"value":9,"detail":{"selected":true}}')
await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('1')
await userEvent.keyboard('{Enter}')
await userEvent.keyboard(' ')
await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('3')
await userEvent.click(disabledChip)
await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('3')
await expect(canvas.getByTestId('chip-last-clicked')).toHaveTextContent('{"value":9,"detail":{"selected":true}}')
await userEvent.click(canvas.getByTestId('chip-click-zero'))
await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('4')
await expect(canvas.getByTestId('chip-last-clicked')).toHaveTextContent('{"value":0}')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Chip'} type={'chip'}/>

<template prop="input">
<StorybookDescriptions componentName={'Chip'} type={'input'}/>
<Canvas of={Component.ChipInput}/>
</template>

<template prop="assistive">
<StorybookDescriptions componentName={'Chip'} type={'assistive'}/>
<Canvas of={Component.ChipAssistive}/>
</template>

<StorybookDescriptions componentName={'Value'} type={'value'}/>

<StorybookDescriptions componentName={'Style'} type={'adaptive'}/>
<Canvas of={Component.ChipAdaptive}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.ChipSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'click'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'getDetail'}/>
<Canvas of={Component.ChipReadExpose}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    description: `
Compact interactive element representing an attribute, selection, or action. Used for making selections, filtering content, or triggering immediate actions in a space-efficient way.
Features support for leading and trailing icons, progress indicators, skeleton state, and disabled/selected/readonly/focus states with adaptive layout options (iconAlways, block, auto) and container queries.
Controlled via label/value props and emits @click events with detailed data. Use for filter tags, toggleable choice groups, or compact interactive labels.
    `
  }
}
