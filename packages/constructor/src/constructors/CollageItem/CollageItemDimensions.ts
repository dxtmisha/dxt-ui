// ai-none

import { hasInjectionContext, inject, ref, watch } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrStyles,
  DesignLifecycleAbstract,
  type DesignName,
  isObjectNotArray
} from '@dxtmisha/functional'

import type { ImageEventData } from '../Image'

import {
  COLLAGE_ITEM_SCALE,
  COLLAGE_NAME_UPDATE,
  type CollageItemDimensionsExpose,
  type CollageUpdate
} from './basicTypes'
import type { CollageItemProps } from './props'
import type { CollageItemEmits } from './types'

/**
 * Class for managing dimensional properties and aspect ratio calculations for CollageItem.
 * Computes grid track factors from loaded image dimensions, binds data attributes and CSS variables,
 * and notifies parent Collage containers to recalculate layouts.
 *
 * Класс для управления свойствами размеров и расчётом соотношения сторон для CollageItem.
 * Вычисляет коэффициенты ячеек сетки по размерам загруженного изображения, формирует data-атрибуты
 * и CSS-переменные, а также уведомляет родительские контейнеры Collage о пересчёте макета.
 */
export class CollageItemDimensions extends DesignLifecycleAbstract {
  /** Injected callback from parent Collage for layout update / Внедрённый коллбэк от родительского Collage для обновления макета */
  readonly update: CollageUpdate | undefined = hasInjectionContext()
    ? inject<CollageUpdate | undefined>(COLLAGE_NAME_UPDATE, undefined)
    : undefined

  /** Property names map / Карта имён свойств */
  protected readonly property: {
    /** CSS property for item height factor / CSS-свойство для коэффициента высоты элемента */
    height: string
    /** CSS property for item width factor / CSS-свойство для коэффициента ширины элемента */
    width: string
  }

  /**
   * Constructor for CollageItemDimensions.
   *
   * Конструктор для CollageItemDimensions.
   * @param props input component properties / входные свойства компонента
   * @param naming component naming helper / помощник именования компонента
   * @param emits constructor emitter for component events / конструктор событий для событий компонента
   */
  constructor(
    protected readonly props: Readonly<CollageItemProps>,
    protected readonly naming: DesignName,
    protected readonly emits?: ConstrEmit<CollageItemEmits>
  ) {
    super()

    this.property = {
      height: naming.getStyle('height'),
      width: naming.getStyle('width')
    }
  }

  /** Reactive reference to calculated height factor / Реактивная ссылка на вычисленный коэффициент высоты */
  readonly height = ref<number | undefined>()

  /** Reactive reference to calculated width factor / Реактивная ссылка на вычисленный коэффициент ширины */
  readonly width = ref<number | undefined>()

  /**
   * Returns bindings and data attributes for the element.
   *
   * Возвращает привязки и data-атрибуты для элемента.
   * @returns dictionary of bindings and attributes / словарь привязок и атрибутов
   */
  get binds(): ConstrBind {
    return {
      'data-collage-item': 'true',
      'data-value': this.props.value,
      'data-height': this.height.value,
      'data-width': this.width.value
    }
  }

  /**
   * Exported dimensional methods.
   *
   * Экспонируемые методы размеров.
   * @returns object with exported dimensional methods / объект с экспонируемыми методами размеров
   */
  get expose(): CollageItemDimensionsExpose {
    return {
      getHeight: this.getHeight,
      getWidth: this.getWidth
    }
  }

  /**
   * Returns inline layout styles including CSS custom properties for masonry and aspect sizing.
   *
   * Возвращает инлайн-стили макета, включая пользовательские CSS-свойства для плиточных и пропорциональных размеров.
   * @returns calculated CSS styles object / объект вычисленных CSS-стилей
   */
  get styles(): ConstrStyles {
    const styles: ConstrStyles = {}

    if (this.height.value !== undefined) {
      styles[this.property.height] = `${this.height.value}`
    }

    if (this.width.value !== undefined) {
      styles[this.property.width] = `${this.width.value}`
    }

    return styles
  }

  /**
   * Returns calculated height factor.
   *
   * Возвращает вычисленный коэффициент высоты.
   * @returns calculated height factor / вычисленный коэффициент высоты
   */
  readonly getHeight = (): number | undefined => this.height.value

  /**
   * Returns calculated width factor.
   *
   * Возвращает вычисленный коэффициент ширины.
   * @returns calculated width factor / вычисленный коэффициент ширины
   */
  readonly getWidth = (): number | undefined => this.width.value

  /**
   * Resets calculated height and width factors when image is cleared or fails validation.
   *
   * Сбрасывает вычисленные коэффициенты высоты и ширины при очистке или невалидном изображении.
   */
  readonly reset = (): void => {
    this.height.value = undefined
    this.width.value = undefined
  }

  /**
   * Registers a reactive watcher resetting stale dimensions whenever props.image changes.
   *
   * Регистрирует реактивный наблюдатель, сбрасывающий устаревшие размеры при изменении props.image.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.props.image,
        (nextImage, previousImage) => {
          if (nextImage !== previousImage) {
            this.reset()
            this.update?.()
          }
        }
      )
    )
  }

  /**
   * Handles image load event, computes proportional grid factors, triggers updates, and emits load event.
   *
   * Обрабатывает событие загрузки изображения, вычисляет пропорциональные коэффициенты сетки, запускает обновления и вызывает событие загрузки.
   * @param event image load event payload / полезная нагрузка события загрузки изображения
   */
  readonly onLoad = (event: ImageEventData): void => {
    const image = event.image

    if (
      isObjectNotArray(image)
      && Number.isFinite(image.width)
      && image.width > 0
      && Number.isFinite(image.height)
      && image.height > 0
    ) {
      this.height.value = Math.max(1, Math.floor(image.height * COLLAGE_ITEM_SCALE / image.width))
      this.width.value = Math.max(1, Math.floor(image.width * COLLAGE_ITEM_SCALE / image.height))
    } else {
      this.reset()
    }

    this.update?.()
    this.emits?.('load', event)
  }
}
