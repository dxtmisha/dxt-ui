import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CarouselPaginationItem from './D1CarouselPaginationItem.vue'
import { CarouselPaginationItemWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type { CarouselPaginationItemExpose } from '@dxtmisha/constructor/CarouselPaginationItem'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CarouselPaginationItem',
  component: D1CarouselPaginationItem,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CarouselPaginationItemWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CarouselPaginationItemWikiStorybook.getWiki(),
  args: CarouselPaginationItemWikiStorybook.getValues()
} satisfies Meta<typeof D1CarouselPaginationItem>

export default meta

type Story = StoryObj<typeof meta>

export const CarouselPaginationItem: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CarouselPaginationItem },
    setup: () => ({ args }),
    template: `
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPaginationItem v-bind="args" />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const indicatorButton = canvasElement.querySelector('.d1-carouselPaginationItem')
    await expect(indicatorButton).toBeInTheDocument()
    await expect(indicatorButton?.tagName).toBe('BUTTON')
    await expect(indicatorButton).toHaveAttribute('type', 'button')
    await expect(indicatorButton).toHaveAttribute('role', 'tab')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CarouselPaginationItemTypes: Story = {
  name: 'Типы индикаторов и ориентация',
  render: () => ({
    components: { D1CarouselPaginationItem },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-bullet" :value="1" type="bullet" />
              <D1CarouselPaginationItem data-testid="cpi-type-bullet-selected" :value="2" type="bullet" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-dot" :value="1" type="dot" />
              <D1CarouselPaginationItem data-testid="cpi-type-dot-selected" :value="2" type="dot" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-line" :value="1" type="line" />
              <D1CarouselPaginationItem data-testid="cpi-type-line-selected" :value="2" type="line" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Vertical</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-vertical-bullet" :value="1" type="bullet" vertical selected />
              <D1CarouselPaginationItem data-testid="cpi-vertical-line" :value="2" type="line" vertical selected />
            </div>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="cpi-type-bullet"]')).toHaveClass('d1-carouselPaginationItem--type--bullet')
    await expect(canvasElement.querySelector('[data-testid="cpi-type-bullet-selected"]')).toHaveClass('d1-carouselPaginationItem--selected')
    await expect(canvasElement.querySelector('[data-testid="cpi-type-dot"]')).toHaveClass('d1-carouselPaginationItem--type--dot')
    await expect(canvasElement.querySelector('[data-testid="cpi-type-line"]')).toHaveClass('d1-carouselPaginationItem--type--line')
    await expect(canvasElement.querySelector('[data-testid="cpi-vertical-bullet"]')).toHaveClass('d1-carouselPaginationItem--vertical')
    await expect(canvasElement.querySelector('[data-testid="cpi-vertical-line"]')).toHaveClass('d1-carouselPaginationItem--vertical')
  }
}
export const CarouselPaginationItemSlots: Story = {
  name: 'Кастомный слот по умолчанию',
  render: () => ({
    components: { D1CarouselPaginationItem },
    setup() {
      const selectedSlide = ref(2)
      const onSelectSlide = (payload: EventClickValue) => {
        selectedSlide.value = Number(payload.value)
      }
      return { selectedSlide, onSelectSlide }
    },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <div role="tablist" aria-label="Numbered slides" class="wiki-storybook-flex">
            <D1CarouselPaginationItem
              v-for="slideNumber in 3"
              :key="slideNumber"
              :data-testid="'cpi-slot-' + slideNumber"
              :value="slideNumber"
              :selected="selectedSlide === slideNumber"
              style="width: auto; height: auto; padding: 4px 10px; font-size: 12px;"
              @click-lite="onSelectSlide"
            >
              <template #default="{ value, selected }">
                <span>{{ selected ? '[' + value + ']' : value }}</span>
              </template>
            </D1CarouselPaginationItem>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const firstIndicator = canvasElement.querySelector('[data-testid="cpi-slot-1"]')
    const secondIndicator = canvasElement.querySelector('[data-testid="cpi-slot-2"]')

    await expect(secondIndicator).toHaveTextContent('[2]')
    await expect(firstIndicator).toHaveTextContent('1')

    if (firstIndicator) {
      await userEvent.click(firstIndicator)
    }
    await expect(firstIndicator).toHaveTextContent('[1]')
    await expect(secondIndicator).toHaveTextContent('2')
  }
}
export const CarouselPaginationItemTestCombinationsAndAria: Story = {
  name: 'Тест: Комбинированные состояния, блокировка кликов и приоритет ARIA-меток',
  render: () => ({
    components: { D1CarouselPaginationItem },
    setup() {
      const blockedClickCount = ref(0)
      const onBlockedClick = (_event: MouseEvent, _payload: EventClickValue) => {
        blockedClickCount.value += 1
      }
      const onBlockedClickLite = (_payload: EventClickValue) => {
        blockedClickCount.value += 1
      }
      return { blockedClickCount, onBlockedClick, onBlockedClickLite }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + disabled</div>
              <D1CarouselPaginationItem
                data-testid="cpi-selected-disabled"
                :value="1"
                selected
                disabled
                @click="onBlockedClick"
                @click-lite="onBlockedClickLite"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + readonly</div>
              <D1CarouselPaginationItem
                data-testid="cpi-selected-readonly"
                :value="2"
                selected
                readonly
                @click="onBlockedClick"
                @click-lite="onBlockedClickLite"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">readonly + disabled</div>
              <D1CarouselPaginationItem
                data-testid="cpi-readonly-disabled"
                :value="3"
                readonly
                disabled
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">ariaLabel precedence</div>
              <D1CarouselPaginationItem
                data-testid="cpi-aria-override"
                :value="4"
                aria-label="Cover slide"
                text-slide="Ignored [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">textSlide template</div>
              <D1CarouselPaginationItem
                data-testid="cpi-text-slide"
                :value="5"
                text-slide="Step [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">value = 0</div>
              <D1CarouselPaginationItem
                data-testid="cpi-value-zero"
                :value="0"
                :index="0"
                text-slide="Slide [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">empty value</div>
              <D1CarouselPaginationItem
                data-testid="cpi-value-empty"
                value=""
                href="#slide"
                to="/slide"
              />
            </div>
          </div>
          <output data-testid="cpi-blocked-count">{{ blockedClickCount }}</output>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const selectedDisabled = canvasElement.querySelector('[data-testid="cpi-selected-disabled"]')
    const selectedReadonly = canvasElement.querySelector('[data-testid="cpi-selected-readonly"]')
    const readonlyDisabled = canvasElement.querySelector('[data-testid="cpi-readonly-disabled"]')
    const ariaOverride = canvasElement.querySelector('[data-testid="cpi-aria-override"]')
    const textSlideIndicator = canvasElement.querySelector('[data-testid="cpi-text-slide"]')
    const zeroValueIndicator = canvasElement.querySelector('[data-testid="cpi-value-zero"]')
    const emptyValueIndicator = canvasElement.querySelector('[data-testid="cpi-value-empty"]')

    await expect(selectedDisabled).toHaveClass('d1-carouselPaginationItem--selected')
    await expect(selectedDisabled).toHaveClass('d1-carouselPaginationItem--disabled')
    await expect(selectedDisabled).toBeDisabled()
    await expect(selectedDisabled).toHaveAttribute('aria-selected', 'true')
    await expect(selectedDisabled).toHaveAttribute('aria-disabled', 'true')
    await expect(selectedDisabled).toHaveAttribute('tabindex', '-1')

    await expect(selectedReadonly).toHaveClass('d1-carouselPaginationItem--selected')
    await expect(selectedReadonly).toHaveClass('d1-carouselPaginationItem--readonly')
    await expect(selectedReadonly).not.toBeDisabled()
    await expect(selectedReadonly).toHaveAttribute('aria-selected', 'true')
    await expect(selectedReadonly).toHaveAttribute('tabindex', '-1')

    await expect(readonlyDisabled).toHaveClass('d1-carouselPaginationItem--readonly')
    await expect(readonlyDisabled).toHaveClass('d1-carouselPaginationItem--disabled')
    await expect(readonlyDisabled).toBeDisabled()

    if (selectedReadonly) {
      await userEvent.click(selectedReadonly)
    }
    await expect(canvasElement.querySelector('[data-testid="cpi-blocked-count"]')).toHaveTextContent('0')

    await expect(ariaOverride).toHaveAttribute('aria-label', 'Cover slide')
    await expect(textSlideIndicator).toHaveAttribute('aria-label', 'Step 5')
    await expect(zeroValueIndicator).toHaveAttribute('data-value', '0')
    await expect(zeroValueIndicator).toHaveAttribute('aria-label', 'Slide 0')
    await expect(emptyValueIndicator).not.toHaveAttribute('aria-label')
  }
}
export const CarouselPaginationItemTestExpose: Story = {
  name: 'Тест: Методы expose (getValue, getDetail, isSelected)',
  render: () => ({
    components: { D1CarouselPaginationItem },
    setup() {
      const itemReference = ref<CarouselPaginationItemExpose>()
      const isSelectedState = ref(false)
      const exposedSummary = ref('')
      const inspectExpose = () => {
        const currentValue = itemReference.value?.getValue?.()
        const currentDetail = itemReference.value?.getDetail?.()
        const currentSelected = itemReference.value?.isSelected()
        exposedSummary.value = String(currentValue) + ':' + String(currentDetail?.key ?? '') + ':' + String(currentSelected)
      }
      const toggleSelected = () => {
        isSelectedState.value = !isSelectedState.value
      }
      return { itemReference, isSelectedState, exposedSummary, inspectExpose, toggleSelected }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPaginationItem
              ref="itemReference"
              data-testid="cpi-expose-item"
              :value="7"
              :detail="{ key: 'hero' }"
              :selected="isSelectedState"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button data-testid="cpi-inspect" class="wiki-storybook-button" @click="inspectExpose">Inspect</button>
            <button data-testid="cpi-toggle" class="wiki-storybook-button" @click="toggleSelected">Toggle selected</button>
          </div>
          <output data-testid="cpi-expose-output">{{ exposedSummary }}</output>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const inspectButton = canvasElement.querySelector('[data-testid="cpi-inspect"]')
    const toggleButton = canvasElement.querySelector('[data-testid="cpi-toggle"]')

    if (inspectButton) {
      await userEvent.click(inspectButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cpi-expose-output"]')).toHaveTextContent('7:hero:false')

    if (toggleButton) {
      await userEvent.click(toggleButton)
    }
    if (inspectButton) {
      await userEvent.click(inspectButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cpi-expose-output"]')).toHaveTextContent('7:hero:true')
  }
}
// :story-items [!] System label / Системная метка
