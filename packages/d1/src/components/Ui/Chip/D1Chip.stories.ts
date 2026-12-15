import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Chip from './D1Chip.vue'
import { ChipWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { ChipExpose } from '@dxtmisha/constructor/Chip'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Chip',
  component: D1Chip,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChipWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChipWikiStorybook.getWiki(),
  args: ChipWikiStorybook.getValues()
} satisfies Meta<typeof D1Chip>

export default meta

type Story = StoryObj<typeof meta>

export const Chip: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Chip },
    setup: () => ({ args }),
    template: `
      <D1Chip v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const chipElement = canvasElement.querySelector('.d1-chip')
    await expect(chipElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChipInput: Story = {
  name: 'Ввод (input)',
  render: () => ({
    components: { D1Chip },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1Chip>Chip</D1Chip>
          <D1Chip input>Tag</D1Chip>
          <D1Chip input icon="person">Contact</D1Chip>
          <D1Chip input selected icon="tag">Keyword</D1Chip>
        </div>
      
    `
  })
}
export const ChipAssistive: Story = {
  name: 'Вспомогательные (assistive)',
  render: () => ({
    components: { D1Chip },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1Chip>Chip</D1Chip>
          <D1Chip assistive>Chip</D1Chip>
          <D1Chip assistive icon="lightbulb">Suggestion</D1Chip>
          <D1Chip assistive selected icon="check">Recommended</D1Chip>
        </div>
      
    `
  })
}
export const ChipAdaptive: Story = {
  name: 'Адаптивные',
  render: () => ({
    components: { D1Chip },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Chip data-testid="chip-adaptive-default" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive</div>
            <D1Chip data-testid="chip-adaptive-block" adaptive="block" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center wiki-storybook-container">
            <div class="wiki-storybook-item__label">Container</div>
            <D1Chip data-testid="chip-adaptive-icon" adaptive="iconAlways" icon="star" label="Chip" aria-label="Star"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="chip-adaptive-default"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="chip-adaptive-block"]')).toHaveClass('d1-chip--adaptive--block')
    await expect(canvasElement.querySelector('[data-testid="chip-adaptive-icon"]')).toHaveClass('d1-chip--adaptive--iconAlways')
  }
}
export const ChipSkeleton: Story = {
  name: 'Скелетон',
  render: () => ({
    components: { D1Chip, D1Skeleton },
    template: `
        
        <D1Skeleton :active="true">
          <D1Chip data-testid="chip-skeleton" isSkeleton>Chip</D1Chip>
        </D1Skeleton>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="chip-skeleton"]')).toBeInTheDocument()
  }
}
export const ChipReadExpose: Story = {
  name: 'Чтение текущего значения и данных',
  render: () => ({
    components: { D1Chip },
    setup() {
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
    },
    template: `
        <div class="wiki-storybook-flex">
          <D1Chip ref="chipReference" :value="chipValue" :detail="{ active: chipValue === 0 }" label="Filter"/>
          <button type="button" class="wiki-storybook-button" data-testid="chip-update" @click="chipValue = 0">Update filter</button>
          <button type="button" class="wiki-storybook-button" data-testid="chip-inspect" @click="inspectChip">Inspect filter</button>
          <output data-testid="chip-exposed">{{ output }}</output>
        </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const inspect = canvas.getByTestId('chip-inspect')
    await userEvent.click(inspect)
    await expect(canvas.getByTestId('chip-exposed')).toHaveTextContent('{"value":"filter","detail":{"active":false}}')
    await userEvent.click(canvas.getByTestId('chip-update'))
    await userEvent.click(inspect)
    await expect(canvas.getByTestId('chip-exposed')).toHaveTextContent('{"value":0,"detail":{"active":true}}')
  }
}
export const ChipTestStatesAndCombinations: Story = {
  name: 'Тест: Состояния, иконки, теги и комбинации свойств',
  render: () => ({
    components: { D1Chip },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1Chip data-testid="chip-default-span" label="Default" icon="home" icon-trailing="close" />
          <D1Chip data-testid="chip-disabled-selected" label="Disabled Selected" disabled selected />
          <D1Chip data-testid="chip-readonly" label="Readonly" readonly focus />
          <D1Chip data-testid="chip-loading" label="Loading" :loading="{ visible: true }" inverse />
          <D1Chip data-testid="chip-grid" label="Grid" grid text-align="center" />
          <D1Chip data-testid="chip-button" label="Native Button" tag="button" type="submit" />
          <D1Chip data-testid="chip-anchor" tag="a" href="/" label-id="chip-link-label" aria-label="All filters">Filters</D1Chip>
          <D1Chip data-testid="chip-hidden-icons" :icon="{ icon: 'star' }" :icon-trailing="{ icon: 'close' }" icon-hide/>
          <D1Chip data-testid="chip-trailing-turn" icon="star" icon-trailing="expand_more" icon-turn icon-trailing-turn-only/>
          <D1Chip data-testid="chip-leading-dir" icon="arrow_forward" icon-dir icon-palette :icon-attrs="{ title: 'Direction' }"/>
          <D1Chip data-testid="chip-trailing-dir" icon="star" icon-trailing="arrow_forward" icon-dir icon-trailing-dir-only icon-trailing-palette/>
          <D1Chip data-testid="chip-zero" :label="0" :value="0" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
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

    await expect(disabledSelected).toHaveClass('d1-chip--disabled')
    await expect(disabledSelected).toHaveClass('d1-chip--selected')
    await expect(disabledSelected).toHaveAttribute('aria-disabled', 'true')

    await expect(readonlyChip).toHaveClass('d1-chip--readonly')
    await expect(readonlyChip).toHaveClass('d1-chip--focus')

    await expect(loadingChip).toHaveClass('d1-chip--inverse')
    await expect(loadingChip).toHaveAttribute('aria-disabled', 'true')
    await expect(gridChip).toHaveClass('d1-chip--grid')
    await expect(gridChip).toHaveClass('d1-chip--textAlign--center')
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
  }
}
export const ChipTestEvents: Story = {
  name: 'Тест: События клика и защита disabled',
  render: () => ({
    components: { D1Chip },
    setup() {
      const lastClicked = ref('none')
      const clickCount = ref(0)
      const onClick = () => {
        clickCount.value++
      }
      const onClickLite = (payload: { value?: unknown, detail?: Record<string, unknown> }) => {
        lastClicked.value = JSON.stringify({ value: payload.value, detail: payload.detail })
      }
      return { lastClicked, clickCount, onClick, onClickLite }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Chip data-testid="chip-click-active" label="Active" :index="9" :detail="{ selected: true }" @click="onClick" @click-lite="onClickLite" />
            <D1Chip data-testid="chip-click-zero" label="Zero" :value="0" :index="9" @click="onClick" @click-lite="onClickLite" />
            <D1Chip data-testid="chip-click-disabled" label="Disabled" value="blocked" disabled @click="onClick" @click-lite="onClickLite" />
          </div>
          <output data-testid="chip-last-clicked">{{ lastClicked }}</output>
          <output data-testid="chip-click-count">{{ clickCount }}</output>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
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
  }
}
// :story-items [!] System label / Системная метка
