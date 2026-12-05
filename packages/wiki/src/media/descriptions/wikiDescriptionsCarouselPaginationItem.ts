import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CarouselPaginationItem component properties
 *
 * Описания свойств компонента CarouselPaginationItem
 */
export const wikiDescriptionsCarouselPaginationItem: StorybookComponentsDescriptionItem = {
  name: 'CarouselPaginationItem',
  description: {
    en: 'Individual interactive pagination indicator button with WAI-ARIA tab semantics, dynamic scale variants, and roving tabindex.',
    ru: 'Отдельный интерактивный индикатор-кнопка пагинации с WAI-ARIA семантикой вкладки, вариантами масштаба и roving tabindex.'
  },
  possibilities: {
    en: [
      'visual indicator types: bullet (expands when selected), dot, and line (type)',
      'horizontal and vertical orientation support for bullet and line variants (vertical)',
      'semantic <button type="button"> with role="tab", aria-selected, aria-disabled, and roving tabindex',
      'dynamic scale modifier variants: none, xs, sm, and md (scale)',
      'standard selected, readonly, and disabled states with automatic click suppression',
      'localized accessible aria-label generation from textSlide template or explicit ariaLabel',
      'structured click and clickLite events carrying EventClickValue (value and detail)',
      'scoped #default slot exposing { value, selected } for custom indicator markup',
      'exposed getValue(), getDetail(), and isSelected() methods'
    ],
    ru: [
      'визуальные типы индикатора: bullet (расширяется при выборе), dot и line (type)',
      'поддержка горизонтальной и вертикальной ориентации для bullet и line (vertical)',
      'семантическая кнопка <button type="button"> с role="tab", aria-selected, aria-disabled и roving tabindex',
      'модификаторы динамического масштаба: none, xs, sm и md (scale)',
      'стандартные состояния selected, readonly и disabled с автоматической блокировкой кликов',
      'локализуемая доступная метка aria-label из шаблона textSlide или явного ariaLabel',
      'структурированные события click и clickLite с объектом EventClickValue (value и detail)',
      'слот #default с параметрами { value, selected } для кастомного содержимого индикатора',
      'экспонируемые методы getValue(), getDetail() и isSelected()'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { EventClickValue } from \'@dxtmisha/constructor\'',
    'import type { CarouselPaginationItemExpose } from \'@dxtmisha/constructor/CarouselPaginationItem\''
  ],
  render: `
    <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <DesignComponent v-bind="args" />
    </div>
  `,
  play: `
const indicatorButton = canvasElement.querySelector('.design-component')
await expect(indicatorButton).toBeInTheDocument()
await expect(indicatorButton?.tagName).toBe('BUTTON')
await expect(indicatorButton).toHaveAttribute('type', 'button')
await expect(indicatorButton).toHaveAttribute('role', 'tab')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'CarouselPaginationItemTypes',
      name: {
        en: 'Indicator types & orientation',
        ru: 'Типы индикаторов и ориентация'
      },
      propsName: ['type', 'vertical', 'selected'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <div class="wiki-storybook-flex">
              <DesignComponent data-testid="cpi-type-bullet" :value="1" type="bullet" />
              <DesignComponent data-testid="cpi-type-bullet-selected" :value="2" type="bullet" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <div class="wiki-storybook-flex">
              <DesignComponent data-testid="cpi-type-dot" :value="1" type="dot" />
              <DesignComponent data-testid="cpi-type-dot-selected" :value="2" type="dot" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <div class="wiki-storybook-flex">
              <DesignComponent data-testid="cpi-type-line" :value="1" type="line" />
              <DesignComponent data-testid="cpi-type-line-selected" :value="2" type="line" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Vertical</div>
            <div class="wiki-storybook-flex">
              <DesignComponent data-testid="cpi-vertical-bullet" :value="1" type="bullet" vertical selected />
              <DesignComponent data-testid="cpi-vertical-line" :value="2" type="line" vertical selected />
            </div>
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="cpi-type-bullet"]')).toHaveClass('design-component--type--bullet')
await expect(canvasElement.querySelector('[data-testid="cpi-type-bullet-selected"]')).toHaveClass('design-component--selected')
await expect(canvasElement.querySelector('[data-testid="cpi-type-dot"]')).toHaveClass('design-component--type--dot')
await expect(canvasElement.querySelector('[data-testid="cpi-type-line"]')).toHaveClass('design-component--type--line')
await expect(canvasElement.querySelector('[data-testid="cpi-vertical-bullet"]')).toHaveClass('design-component--vertical')
await expect(canvasElement.querySelector('[data-testid="cpi-vertical-line"]')).toHaveClass('design-component--vertical')
      `
    },
    {
      id: 'CarouselPaginationItemSlots',
      name: {
        en: 'Custom default slot',
        ru: 'Кастомный слот по умолчанию'
      },
      propsName: ['selected', 'value'],
      setup: `
      const selectedSlide = ref(2)
      const onSelectSlide = (payload: EventClickValue) => {
        selectedSlide.value = Number(payload.value)
      }
      return { selectedSlide, onSelectSlide }
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <div role="tablist" aria-label="Numbered slides" class="wiki-storybook-flex">
            <DesignComponent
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
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
const firstIndicator = canvasElement.querySelector('[data-testid="cpi-slot-1"]')
const secondIndicator = canvasElement.querySelector('[data-testid="cpi-slot-2"]')

await expect(secondIndicator).toHaveTextContent('[2]')
await expect(firstIndicator).toHaveTextContent('1')

if (firstIndicator) {
  await userEvent.click(firstIndicator)
}
await expect(firstIndicator).toHaveTextContent('[1]')
await expect(secondIndicator).toHaveTextContent('2')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only)
    // =========================================================================
    {
      id: 'CarouselPaginationItemTestCombinationsAndAria',
      name: {
        en: 'Test: Combined states, click blocking, and ARIA label precedence',
        ru: 'Тест: Комбинированные состояния, блокировка кликов и приоритет ARIA-меток'
      },
      propsName: ['selected', 'readonly', 'disabled', 'value', 'index', 'to', 'href', 'ariaLabel', 'textSlide'],
      setup: `
      const blockedClickCount = ref(0)
      const onBlockedClick = (_event: MouseEvent, _payload: EventClickValue) => {
        blockedClickCount.value += 1
      }
      const onBlockedClickLite = (_payload: EventClickValue) => {
        blockedClickCount.value += 1
      }
      return { blockedClickCount, onBlockedClick, onBlockedClickLite }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + disabled</div>
              <DesignComponent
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
              <DesignComponent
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
              <DesignComponent
                data-testid="cpi-readonly-disabled"
                :value="3"
                readonly
                disabled
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">ariaLabel precedence</div>
              <DesignComponent
                data-testid="cpi-aria-override"
                :value="4"
                aria-label="Cover slide"
                text-slide="Ignored [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">textSlide template</div>
              <DesignComponent
                data-testid="cpi-text-slide"
                :value="5"
                text-slide="Step [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">value = 0</div>
              <DesignComponent
                data-testid="cpi-value-zero"
                :value="0"
                :index="0"
                text-slide="Slide [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">empty value</div>
              <DesignComponent
                data-testid="cpi-value-empty"
                value=""
                href="#slide"
                to="/slide"
              />
            </div>
          </div>
          <output data-testid="cpi-blocked-count">{{ blockedClickCount }}</output>
        </div>
      `,
      play: `
const selectedDisabled = canvasElement.querySelector('[data-testid="cpi-selected-disabled"]')
const selectedReadonly = canvasElement.querySelector('[data-testid="cpi-selected-readonly"]')
const readonlyDisabled = canvasElement.querySelector('[data-testid="cpi-readonly-disabled"]')
const ariaOverride = canvasElement.querySelector('[data-testid="cpi-aria-override"]')
const textSlideIndicator = canvasElement.querySelector('[data-testid="cpi-text-slide"]')
const zeroValueIndicator = canvasElement.querySelector('[data-testid="cpi-value-zero"]')
const emptyValueIndicator = canvasElement.querySelector('[data-testid="cpi-value-empty"]')

await expect(selectedDisabled).toHaveClass('design-component--selected')
await expect(selectedDisabled).toHaveClass('design-component--disabled')
await expect(selectedDisabled).toBeDisabled()
await expect(selectedDisabled).toHaveAttribute('aria-selected', 'true')
await expect(selectedDisabled).toHaveAttribute('aria-disabled', 'true')
await expect(selectedDisabled).toHaveAttribute('tabindex', '-1')

await expect(selectedReadonly).toHaveClass('design-component--selected')
await expect(selectedReadonly).toHaveClass('design-component--readonly')
await expect(selectedReadonly).not.toBeDisabled()
await expect(selectedReadonly).toHaveAttribute('aria-selected', 'true')
await expect(selectedReadonly).toHaveAttribute('tabindex', '-1')

await expect(readonlyDisabled).toHaveClass('design-component--readonly')
await expect(readonlyDisabled).toHaveClass('design-component--disabled')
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
      `
    },
    {
      id: 'CarouselPaginationItemTestExpose',
      name: {
        en: 'Test: Expose methods (getValue, getDetail, isSelected)',
        ru: 'Тест: Методы expose (getValue, getDetail, isSelected)'
      },
      propsName: ['value', 'detail', 'selected'],
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <DesignComponent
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
      `,
      play: `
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
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CarouselPaginationItem'} type={'carouselPaginationItem'}/>
<Canvas of={Component.CarouselPaginationItemTypes}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'click'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'getDetail'}/>
<StorybookDescriptions componentName={'Expose'} type={'isSelected'}/>
    `,
    slots: `
<Canvas of={Component.CarouselPaginationItemSlots}/>
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    description: `
Individual semantic <button type="button"> pagination indicator for carousels and multi-step viewports.
Provides role="tab", aria-selected, aria-disabled, roving tabindex, localized aria-label via textSlide/ariaLabel, visual types (bullet, dot, line), vertical orientation, dynamic scale variants (none, xs, sm, md), selected/readonly/disabled states, click/clickLite events with EventClickValue payload, and a #default scoped slot receiving { value, selected }.
    `,
    hide: true
  }
}
