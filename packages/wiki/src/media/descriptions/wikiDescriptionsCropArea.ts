import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CropArea component properties
 *
 * Описания свойств компонента CropArea
 */
export const wikiDescriptionsCropArea: StorybookComponentsDescriptionItem = {
  name: 'CropArea',
  description: {
    en: 'An interactive component for defining rectangular crop and clipping boundaries over images and media',
    ru: 'Интерактивный компонент для определения границ кадрирования и обрезки поверх изображений и медиа'
  },
  possibilities: {
    en: [
      '8-directional boundary handles for precise edge and corner resizing',
      'central panning zone for moving the entire crop frame without resizing',
      'automatic CSS custom property updates (--design-component-sys-crop-top/right/bottom/left)',
      'two-way reactive coordinate binding via v-model and v-model:value',
      'configurable minimum and maximum side dimensions via min and max props',
      'keyboard navigation and resizing with configurable step and tabindex',
      'selective direction disabling (disabledTop, disabledRight, disabledBottom, disabledLeft)',
      'readonly mode hides the crop overlay and cancels active drags while preserving coordinates',
      'programmatic control via expose methods (get, set, reset)'
    ],
    ru: [
      '8 направлений маркеров для точного изменения размера краев и углов',
      'центральная зона перемещения для сдвига всей рамки кадрирования без изменения размера',
      'автоматическое обновление пользовательских CSS-переменных (--design-component-sys-crop-top/right/bottom/left)',
      'двусторонняя реактивная привязка координат через v-model и v-model:value',
      'настройка минимального и максимального размера сторон через свойства min и max',
      'клавиатурная навигация и изменение размера с настраиваемыми step и tabindex',
      'выборочное отключение направлений (disabledTop, disabledRight, disabledBottom, disabledLeft)',
      'режим readonly скрывает рамку и отменяет активное перетаскивание с сохранением координат',
      'программное управление через методы expose (get, set, reset)'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { CropAreaCoordinator, CropAreaEventParameters, CropAreaExpose } from \'@dxtmisha/constructor/CropArea\''
  ],
  render: `
    <div
      class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
    >
      <DesignComponent v-bind="args"/>
    </div>
  `,
  play: `
const cropAreaElement = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(cropAreaElement).toBeInTheDocument()
await expect(cropAreaElement).not.toHaveAttribute('aria-disabled')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (User-Facing)
    // =========================================================================
    {
      id: 'CropAreaVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      propsName: ['value', 'modelValue'],
      setup: `
      const coordinator = ref<CropAreaCoordinator>([15, 20, 15, 20])
      const setCenter = () => {
        coordinator.value = [25, 25, 25, 25]
      }
      const resetFull = () => {
        coordinator.value = [0, 0, 0, 0]
      }
      return {
        coordinator,
        setCenter,
        resetFull
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="crop-coords">Coordinates [top, right, bottom, left]: {{ coordinator }}</span>
            <button type="button" class="wiki-storybook-button" @click="setCenter">Center 50%</button>
            <button type="button" class="wiki-storybook-button" @click="resetFull">Reset</button>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
          >
            <DesignComponent v-model="coordinator"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const cropElement = canvasElement.querySelector<HTMLElement>('.design-component')
await expect(cropElement).toBeInTheDocument()
await expect(canvasElement.querySelector('[data-testid="crop-coords"]')).toHaveTextContent('15')

await step('Update coordinates to Center 50%', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Center 50%' }))
  await expect(canvasElement.querySelector('[data-testid="crop-coords"]')).toHaveTextContent('25')
})

await step('Reset coordinates to full area', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
  await expect(canvasElement.querySelector('[data-testid="crop-coords"]')).toHaveTextContent('0')
})
      `
    },
    {
      id: 'CropAreaProgrammaticControl',
      name: {
        en: 'Programmatic control (get, set, reset)',
        ru: 'Программное управление (get, set, reset)'
      },
      setup: `
      const cropReference = ref<CropAreaExpose | null>(null)
      const reportedValue = ref<string>('initial')

      const applyPreset = () => {
        cropReference.value?.set([20, 15, 25, 10])
        reportedValue.value = JSON.stringify(cropReference.value?.get())
      }

      const resetPreset = () => {
        cropReference.value?.reset()
        reportedValue.value = JSON.stringify(cropReference.value?.get())
      }

      return {
        cropReference,
        reportedValue,
        applyPreset,
        resetPreset
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="applyPreset">Set [20, 15, 25, 10]</button>
            <button type="button" class="wiki-storybook-button" @click="resetPreset">Reset Expose</button>
            <span data-testid="crop-expose-output">{{ reportedValue }}</span>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
          >
            <DesignComponent ref="cropReference" :value="[10, 10, 10, 10]"/>
          </div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)

await step('Call expose().set() and get()', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Set [20, 15, 25, 10]' }))
  await expect(canvasElement.querySelector('[data-testid="crop-expose-output"]')).toHaveTextContent('[20,15,25,10]')
})

await step('Call expose().reset()', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Reset Expose' }))
  await expect(canvasElement.querySelector('[data-testid="crop-expose-output"]')).toHaveTextContent('[10,10,10,10]')
})
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only — NEVER in documentation)
    // =========================================================================
    {
      id: 'CropAreaTestStatesAndOptions',
      name: {
        en: 'Test: Disabled, readonly, edge locks, custom tag and min',
        ru: 'Тест: Отключение, readonly, блокировки сторон, кастомный tag и min'
      },
      propsName: ['disabled', 'readonly', 'disabledTop', 'disabledRight', 'disabledBottom', 'disabledLeft', 'tag', 'min'],
      setup: `
      const isReadonly = ref(false)
      return { isReadonly }
      `,
      template: `
        <button type="button" class="wiki-storybook-button" @click="isReadonly = !isReadonly">Toggle readonly</button>
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-disabled"
          >
            <DesignComponent :value="[15, 15, 15, 15]" disabled/>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-readonly"
          >
            <DesignComponent :value="[15, 15, 15, 15]" readonly/>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-locks"
          >
            <DesignComponent
              :value="[10, 10, 10, 10]"
              :readonly="isReadonly"
              :min="20"
              tag="section"
              disabled-top
              disabled-right
              disabled-bottom
              disabled-left
            />
          </div>
        </div>
      `,
      play: `
const disabledCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-disabled"] .design-component')
const readonlyCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-readonly"] .design-component')
const lockedCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-locks"] .design-component')

await expect(disabledCrop).toBeInTheDocument()
await expect(disabledCrop).toHaveClass('design-component--disabled')
await expect(disabledCrop).toHaveAttribute('aria-disabled', 'true')

expect(readonlyCrop).toBeNull()

await expect(lockedCrop).toBeInTheDocument()
expect(lockedCrop?.tagName).toBe('SECTION')
await expect(lockedCrop).toHaveClass('design-component--disabledTop')
await expect(lockedCrop).toHaveClass('design-component--disabledRight')
await expect(lockedCrop).toHaveClass('design-component--disabledBottom')
await expect(lockedCrop).toHaveClass('design-component--disabledLeft')
await expect(lockedCrop).not.toHaveAttribute('aria-disabled')

await step('Cancel the active drag on readonly', async () => {
  const center = lockedCrop?.querySelector<HTMLElement>('[data-value="center"]')
  await expect(center).toBeInTheDocument()
  await fireEvent.mouseDown(center!, { buttons: 1 })
  await expect(canvasElement.ownerDocument.body).toHaveClass('design-component__blockSelection')

  const toggle = within(canvasElement).getByRole('button', { name: 'Toggle readonly' })
  await fireEvent.click(toggle)
  await expect(lockedCrop).not.toBeInTheDocument()
  await expect(canvasElement.ownerDocument.body).not.toHaveClass('design-component__blockSelection')
})
      `
    },
    {
      id: 'CropAreaTestConstraintsKeyboardAndEvents',
      name: {
        en: 'Test: Max, step, tabindex, keyboard navigation and resize event',
        ru: 'Тест: Max, step, tabindex, клавиатурная навигация и событие resize'
      },
      propsName: ['max', 'step', 'tabindex'],
      setup: `
      const keyboardCoordinator = ref<CropAreaCoordinator>([25, 25, 25, 25])
      const lastResizeDirection = ref<string>('none')
      const onResize = (parameters: CropAreaEventParameters) => {
        lastResizeDirection.value = parameters.direction
      }
      return {
        keyboardCoordinator,
        lastResizeDirection,
        onResize
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="crop-keyboard-coords">{{ keyboardCoordinator }}</span>
            <span data-testid="crop-resize-direction">{{ lastResizeDirection }}</span>
          </div>
          <div class="wiki-storybook-group">
            <div
              class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
              data-testid="crop-host-keyboard"
            >
              <DesignComponent
                v-model="keyboardCoordinator"
                :min="20"
                :max="80"
                :step="5"
                :tabindex="0"
                @resize="onResize"
              />
            </div>
            <div
              class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
              data-testid="crop-host-tabindex"
            >
              <DesignComponent :value="[20, 20, 20, 20]" tabindex="-1"/>
            </div>
          </div>
        </div>
      `,
      play: `
const keyboardCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-keyboard"] .design-component')
const nonTabbableCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-tabindex"] .design-component')

await expect(keyboardCrop).toBeInTheDocument()
await expect(keyboardCrop).toHaveAttribute('tabindex', '0')
await expect(nonTabbableCrop).toHaveAttribute('tabindex', '-1')

keyboardCrop?.focus()
await userEvent.keyboard('{ArrowRight}')
await expect(canvasElement.querySelector('[data-testid="crop-keyboard-coords"]')).toHaveTextContent('30')
await expect(canvasElement.querySelector('[data-testid="crop-resize-direction"]')).toHaveTextContent('center')

await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}')
await expect(canvasElement.querySelector('[data-testid="crop-keyboard-coords"]')).toHaveTextContent('20')
await expect(canvasElement.querySelector('[data-testid="crop-resize-direction"]')).toHaveTextContent('bottom')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CropArea'} type={'cropArea'}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.CropAreaVModel}/>
    `,
    events: `
<StorybookDescriptions componentName={'CropArea'} type={'event.resize'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'CropArea'} type={'expose'}/>
<Canvas of={Component.CropAreaProgrammaticControl}/>
    `
  },
  ai: {
    description: `
Overlay component for cropping and framing graphic content or rectangular regions.
Calculates coordinate insets in percentages ([top, right, bottom, left]) and dynamically sets CSS custom properties on the root element.
Supports 8-direction resizing (top, right, bottom, left, and 4 corner handles) along with dragging the central crop area.
Features boundary clamping, minimum dimension constraints (min prop), individual edge disable flags (disabledTop/Right/Bottom/Left), readonly hiding, and document selection locking during drag.
    `,
    hide: true
  }
}
