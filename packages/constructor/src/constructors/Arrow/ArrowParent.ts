// ai-none

import { ref, type Ref, shallowRef, triggerRef, watch } from 'vue'
import {
  type DesignName,
  DesignLifecycleAbstract,
  toNumber
} from '@dxtmisha/functional'

import type { ArrowElement } from './ArrowElement'

/**
 * Class for working with the parent element.
 * It manages style tracking and coordinate synchronization with the element that contains the arrow.
 *
 * Класс для работы с родительским элементом.
 * Управляет отслеживанием стилей и синхронизацией координат с элементом, в котором находится стрелка.
 */
export class ArrowParent extends DesignLifecycleAbstract {
  /** Saved reference to the modified parent element for cleanup / Сохранённая ссылка на модифицированный родительский элемент для очистки */
  protected currentParent?: HTMLElement

  /**
   * Constructor.
   *
   * Конструктор.
   * @param element arrow element / элемент стрелки
   * @param naming component naming helper / помощник именования компонента
   * @param elementItem function returning arrow element / функция, возвращающая элемент стрелки
   */
  constructor(
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly elementItem: () => ArrowElement
  ) {
    super()
  }

  /** Border color of the parent element / Цвет границы родительского элемента */
  protected readonly borderColorParent = ref<string>()

  /** Computed styles of the parent element / Вычисленные стили родительского элемента */
  protected readonly styles = shallowRef<CSSStyleDeclaration>()

  /**
   * Background color of the parent element.
   *
   * Цвет фона родительского элемента.
   * @returns parent background color / цвет фона родительского элемента
   */
  get background(): string {
    return this.styles.value?.backgroundColor || 'transparent'
  }

  /**
   * Border color of the parent element.
   *
   * Цвет границы родительского элемента.
   * @returns parent border color / цвет границы родительского элемента
   */
  get borderColor(): string {
    return this.borderColorParent.value || 'transparent'
  }

  /**
   * Border radius of the parent element.
   *
   * Радиус границы родительского элемента.
   * @returns parent border radius / радиус границы родительского элемента
   */
  get borderRadius(): string {
    return this.styles.value?.borderRadius || '0px'
  }

  /**
   * Border radius of the parent element as a number.
   *
   * Радиус границы родительского элемента в виде числа.
   * @returns parent border radius in pixels / радиус границы в пикселях
   */
  get borderRadiusNumber(): number {
    return toNumber(this.borderRadius)
  }

  /**
   * Border width of the parent element.
   *
   * Ширина границы родительского элемента.
   * @returns parent border width / ширина границы родительского элемента
   */
  get borderWidth(): string {
    return this.styles.value?.borderWidth || '0px'
  }

  /**
   * Parent element.
   *
   * Родительский элемент.
   * @returns parent HTML element or undefined / родительский HTML-элемент или undefined
   */
  get elementParent(): HTMLElement | undefined {
    return this.element.value?.parentElement ?? this.currentParent
  }

  /**
   * Checks if the parent element has a border.
   *
   * Проверяет, есть ли у родительского элемента граница.
   * @returns border presence status / статус наличия границы
   */
  isBorder(): boolean {
    return this.borderWidth !== '0px'
  }

  /**
   * Updates the styles of the parent element from its computed styles.
   *
   * Обновляет стили родительского элемента по его вычисленным стилям.
   */
  readonly update = (): void => {
    this.startAnimationFrame(() => {
      const nextParent = this.element.value?.parentElement ?? undefined

      if (this.currentParent && this.currentParent !== nextParent) {
        this.unset()
      }

      if (nextParent) {
        delete nextParent.dataset.arrow

        this.currentParent = nextParent
        this.styles.value = getComputedStyle(nextParent)
        triggerRef(this.styles)
        this.borderColorParent.value = this.styles.value.borderColor

        nextParent.classList.add(this.naming.getSubClass('parent'))
        nextParent.style.setProperty(this.naming.getStyle('height'), String(this.elementItem().height))

        if (this.isBorder()) {
          nextParent.dataset.arrow = 'border'
        } else {
          delete nextParent.dataset.arrow
        }
      }
    })
  }

  /**
   * Hook executed when component mounts.
   *
   * Хук, выполняемый при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.update()
    this.registerWatch(
      watch(this.element, this.update)
    )
  }

  /**
   * Hook executed when component unmounts.
   *
   * Хук, выполняемый при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
    this.unset()
  }

  /**
   * Returns the parent element targeted for style cleanup.
   *
   * Возвращает родительский элемент для очистки стилей.
   * @returns parent HTML element or undefined / родительский HTML-элемент или undefined
   */
  protected getElementParentForUnset(): HTMLElement | undefined {
    return this.currentParent ?? this.element.value?.parentElement ?? undefined
  }

  /**
   * Unset styles for the parent element.
   *
   * Сброс стилей для родительского элемента.
   */
  protected unset(): void {
    const elementParent = this.getElementParentForUnset()

    if (elementParent) {
      elementParent.classList.remove(this.naming.getSubClass('parent'))
      elementParent.style.removeProperty(this.naming.getStyle('height'))
      delete elementParent.dataset.arrow
    }

    this.currentParent = undefined
    this.styles.value = undefined
    this.borderColorParent.value = undefined
  }
}
