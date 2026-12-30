import { computed } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract,
  isDomRuntime,
  isFilled,
  isMetaKey,
  isRtl,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { type SkeletonClassesList, SkeletonInclude } from '../Skeleton'

import { SwatchState } from './SwatchState'

import type { AriaList } from '../../types/ariaTypes'
import type { SwatchItem, SwatchSlotData, SwatchValue } from './basicTypes'
import type { SwatchProps } from './props'
import type { SwatchComponents, SwatchEmits, SwatchSlots } from './types'

/** Swatch dependency constructors type / Тип конструкторов зависимостей Swatch */
export type SwatchConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Label manager constructor / Конструктор менеджера заголовка */
  label: typeof LabelInclude
  /** Model value synchronizer constructor / Конструктор синхронизации модели */
  model: typeof ModelValueInclude<SwatchValue>
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Swatch state manager constructor / Конструктор состояния вариантов */
  state: typeof SwatchState
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/** Pattern matching unsafe CSS tokens rejected in inline custom properties / Паттерн небезопасных CSS-конструкций, отклоняемых в инлайн-переменных */
const CSS_UNSAFE_COLOR_PATTERN = /[;{}<>'"\\\r\n]|\/\*|\*\/|\b(?:url|expression)\s*\(|@import\b/i

/**
 * Swatch orchestrator class for product variant selection (colors, textures, sizes, weights).
 *
 * Класс-оркестратор Swatch для выбора вариантов товара (цвета, текстуры, размеры, фасовка).
 */
export class Swatch extends DesignLogicAbstract<
  HTMLDivElement,
  SwatchComponents,
  SwatchEmits,
  SwatchSlots,
  SwatchProps,
  SwatchConstructors
> {
  /**
   * Validates and sanitizes a CSS color value before binding it to an inline custom property.
   * Rejects characters and functions that can inject CSS declarations during SSR or client rendering.
   *
   * Проверяет и очищает строковое значение CSS-цвета перед передачей в инлайн-переменную.
   * Отклоняет символы и функции, способные внедрять CSS-декларации при SSR или клиентском рендеринге.
   * @param color raw CSS color string / исходная строка CSS-цвета
   * @returns trimmed safe color string or undefined / безопасная строка цвета или undefined
   */
  static sanitizeColor(color?: string): string | undefined {
    if (!isString(color) || !isFilled(color)) {
      return undefined
    }

    const trimmed = color.trim()

    if (trimmed.length === 0 || CSS_UNSAFE_COLOR_PATTERN.test(trimmed)) {
      return undefined
    }

    return trimmed
  }

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SwatchConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(
        this.props,
        this.slots?.label ? { label: this.slots.label } : undefined
      ),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        true,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    model: {
      item: ModelValueInclude<SwatchValue>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => this.props.modelValue ?? this.props.value),
        () => this.props.readonly
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classText']
      ]
    },
    state: {
      item: SwatchState,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /** Active radio item index for WAI-ARIA roving tabindex / Индекс активного radio-варианта для roving tabindex по WAI-ARIA */
  protected readonly activeTabIndex = computed<number>(() => {
    const state = this.i('state')
    const items = state.getItems()
    const selectedIndex = items.findIndex(
      entry => state.isSelected(entry.value) && !state.isItemDisabled(entry)
    )

    if (selectedIndex >= 0) {
      return selectedIndex
    }

    return items.findIndex(entry => !state.isItemDisabled(entry))
  })

  /**
   * ARIA attributes for the options list container.
   *
   * ARIA-атрибуты для контейнера списка вариантов.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get ariaList(): AriaList {
    const labelId = this.callInstance('label', item => (item.is ? item.id : undefined))

    return {
      ...AriaStaticInclude.role(this.props.multiple ? 'group' : 'radiogroup'),
      ...(this.props.ariaLabel
        ? AriaStaticInclude.label(this.props.ariaLabel)
        : (labelId ? AriaStaticInclude.labelledby(labelId) : {})),
      ...AriaStaticInclude.readonly(Boolean(this.props.readonly))
    }
  }

  /**
   * Dynamic classes for the root element.
   *
   * Динамические классы для корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('multiple')]: Boolean(this.props.multiple)
    }
  }

  /**
   * Checks whether a swatch option renders a visual color or image fill.
   *
   * Проверяет, отображает ли вариант цветную или графическую заливку.
   * @param item swatch item / элемент варианта
   * @returns true if visual swatch / true для цветного/фото-образца
   */
  isVisualSwatch(item: SwatchItem): boolean {
    return Boolean(Swatch.sanitizeColor(item.color)) || isFilled(item.image)
  }

  /**
   * Returns bindings for an individual swatch button.
   *
   * Возвращает привязки для кнопки варианта.
   * @param item swatch item / элемент варианта
   * @param index item index / индекс варианта
   * @returns button bindings / привязки кнопки
   */
  getItemBinds(item: SwatchItem, index: number): ConstrBind {
    const state = this.i('state')
    const enabled = this.i('enabled')
    const selected = state.isSelected(item.value)
    const disabled = state.isItemDisabled(item)
    const unavailableText = item.outOfStock ? this.i('text').unavailable : undefined
    const caption = !this.isVisualSwatch(item) ? item.caption?.trim() : undefined
    const ariaLabelParts = [item.label]

    if (caption) {
      ariaLabelParts.push(caption)
    }

    if (item.outOfStock && unavailableText) {
      ariaLabelParts.push(unavailableText)
    }

    const ariaLabel = ariaLabelParts.join(', ')
    const tabIndex = this.props.multiple
      ? undefined
      : this.getRovingTabIndex(index, disabled)

    return {
      type: 'button',
      ...(this.props.multiple
        ? AriaStaticInclude.pressed(selected)
        : {
            ...AriaStaticInclude.role('radio'),
            ...AriaStaticInclude.checked(selected),
            tabindex: tabIndex
          }),
      ...AriaStaticInclude.label(ariaLabel),
      disabled: disabled,
      ...(enabled.isReadonly && !disabled ? AriaStaticInclude.disabled(true) : {}),
      onClick: () => state.select(item.value),
      onKeydown: (event: KeyboardEvent) => this.onKeydown(event, index)
    }
  }

  /**
   * Builds dynamic classes for a swatch item button.
   *
   * Формирует динамические классы для кнопки варианта.
   * @param item swatch item / элемент варианта
   * @returns class object / объект классов
   */
  getItemClasses(item: SwatchItem): ConstrClassObject {
    const state = this.i('state')
    const isVisual = this.isVisualSwatch(item)

    return {
      [this.naming.getStatusClass('selected')]: state.isSelected(item.value),
      [this.naming.getStatusClass('disabled')]: state.isItemDisabled(item),
      [this.naming.getStatusClass('outOfStock')]: Boolean(item.outOfStock),
      [this.naming.getStatusClass('visual')]: isVisual,
      [this.naming.getStatusClass('split')]: isVisual && Boolean(Swatch.sanitizeColor(item.colorSecondary))
    }
  }

  /**
   * Computes inline CSS color variables for color and two-tone swatches.
   *
   * Вычисляет инлайн-переменные цвета для одно- и двухцветных образцов.
   * @param item swatch item / элемент варианта
   * @returns styles object / объект стилей
   */
  getItemStyles(item: SwatchItem): ConstrStyles {
    const styles: ConstrStyles = {}
    const color = Swatch.sanitizeColor(item.color)
    const colorSecondary = Swatch.sanitizeColor(item.colorSecondary)

    if (color) {
      styles[this.naming.getStyle('color')] = color
    }

    if (colorSecondary) {
      styles[this.naming.getStyle('color-secondary')] = colorSecondary
    }

    return styles
  }

  /**
   * Returns a specific skeleton utility class when skeleton mode is enabled.
   *
   * Возвращает указанный служебный класс скелетона при активном режиме скелетона.
   * @param type skeleton class key / ключ класса скелетона
   * @returns classes object / объект классов
   */
  getSkeletonClass(type: keyof SkeletonClassesList): ConstrClassObject {
    return this.callInstance(
      'skeleton',
      item => (this.props.isSkeleton ? { [item.classesSkeleton[type]]: true } : {}),
      {}
    )
  }

  /**
   * Builds slot context data for a swatch item.
   *
   * Формирует контекст слота для варианта.
   * @param item swatch item / элемент варианта
   * @param index item index / индекс варианта
   * @returns slot data object / объект данных слота
   */
  getSlotData(item: SwatchItem, index: number): SwatchSlotData {
    const state = this.i('state')

    return {
      item,
      index,
      selected: state.isSelected(item.value),
      disabled: state.isItemDisabled(item),
      outOfStock: Boolean(item.outOfStock),
      select: () => state.select(item.value)
    }
  }

  /**
   * Computes WAI-ARIA roving tabindex (`0` for the active or first enabled radio, `-1` for others).
   *
   * Вычисляет roving tabindex по WAI-ARIA (`0` для выбранного или первого доступного radio, `-1` для остальных).
   * @param index current option index / индекс текущего варианта
   * @param disabled whether the current option is disabled / отключён ли текущий вариант
   * @returns roving tabindex value / значение tabindex
   */
  protected getRovingTabIndex(index: number, disabled: boolean): number {
    if (disabled) {
      return -1
    }

    return index === this.activeTabIndex.value ? 0 : -1
  }

  /**
   * Handles roving arrow-key navigation across enabled swatch buttons.
   *
   * Обрабатывает навигацию стрелками по доступным кнопкам вариантов.
   * @param event keyboard event / событие клавиатуры
   * @param index current item index / индекс текущего варианта
   */
  protected onKeydown(event: KeyboardEvent, index: number): void {
    if (event.isComposing || isMetaKey(event)) {
      return
    }

    const state = this.i('state')
    const items = state.getItems()

    if (items.length === 0) {
      return
    }

    let step = 0
    let targetIndex: number | undefined

    switch (event.key) {
      case 'ArrowRight':
        step = isRtl(this.element.value) ? -1 : 1
        break
      case 'ArrowLeft':
        step = isRtl(this.element.value) ? 1 : -1
        break
      case 'ArrowDown':
        step = 1
        break
      case 'ArrowUp':
        step = -1
        break
      case 'Home':
        targetIndex = 0
        break
      case 'End':
        targetIndex = items.length - 1
        break
    }

    if (step === 0 && targetIndex === undefined) {
      return
    }

    if (step !== 0) {
      for (let offset = 1; offset <= items.length; offset++) {
        const candidate = (((index + (step * offset)) % items.length) + items.length) % items.length
        const item = items[candidate]

        if (item && !state.isItemDisabled(item)) {
          targetIndex = candidate
          break
        }
      }
    } else if (targetIndex !== undefined) {
      const direction = targetIndex === 0 ? 1 : -1

      for (let offset = 0; offset < items.length; offset++) {
        const candidate = targetIndex + direction * offset
        const item = items[candidate]

        if (item && !state.isItemDisabled(item)) {
          targetIndex = candidate
          break
        }
      }
    }

    if (targetIndex === undefined) {
      return
    }

    const targetItem = items[targetIndex]

    if (!targetItem || state.isItemDisabled(targetItem)) {
      return
    }

    event.preventDefault()

    if (!this.props.multiple) {
      state.select(targetItem.value)
    }

    if (isDomRuntime() && this.element.value) {
      const itemSelector = `button.${this.naming.getSubClass('item')}`
      const buttons = this.element.value.querySelectorAll<HTMLButtonElement>(itemSelector)
      buttons[targetIndex]?.focus()
    }
  }
}
