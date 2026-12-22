// ai-none

import { nextTick, shallowRef, watch, type Ref } from 'vue'
import { DesignLifecycleAbstract, getElementId, isFilled, isFilledOrNumber, isNumber } from '@dxtmisha/functional'

import type { FieldProps } from './props'

/**
 * Class for managing DOM elements and their attributes in the field.
 * It handles the root container tag, inline label tag/for attributes, and references to the input element.
 *
 * Класс для управления DOM-элементами и их атрибутами в поле.
 * Управляет корневым тегом контейнера, тегом/атрибутом 'for' встроенной метки и ссылками на элемент ввода.
 */
export class FieldElement extends DesignLifecycleAbstract {
  /**
   * Checks if the field style is classic.
   *
   * Проверяет, является ли поле классическим.
   * @param props input properties / входящие свойства
   * @returns true if style is classic / true, если стиль классический
   */
  static isClassic(props?: Readonly<FieldProps>): boolean {
    return Boolean(
      props?.classic
      && !props.basic
      && !props.boxed
      && !props.filled
      && !props.outlined
      && !props.tonal
    )
  }

  /** Default unique element identifier / Идентификатор элемента по умолчанию */
  protected readonly elementIdDefault = getElementId()

  /**
   * Constructor for initializing FieldElement.
   *
   * Конструктор для инициализации FieldElement.
   * @param props input properties / входящие свойства
   * @param element reference to the parent DOM element / ссылка на родительский DOM-элемент
   */
  constructor(
    protected readonly props: Readonly<FieldProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>
  ) {
    super()
  }

  /** Reactive reference to the input element / Реактивная ссылка на элемент ввода */
  readonly inputElement = shallowRef<HTMLInputElement | undefined>()

  /**
   * Lifecycle hook executed after component mounting.
   * Watches the root element reference and resolves the inner input element on the next tick.
   *
   * Хук жизненного цикла, выполняемый после монтирования компонента.
   * Отслеживает ссылку на корневой элемент и находит внутренний элемент ввода на следующем тике.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(this.element, this.update)
    )
    void nextTick().then(() => {
      if (this.watchStops?.length) {
        this.update()
      }
    })
  }

  /**
   * Returns the value for the 'for' attribute of the label.
   *
   * Возвращает значение для атрибута 'for' метки.
   * @returns element ID or undefined / идентификатор элемента или undefined
   */
  get forId(): string | undefined {
    return FieldElement.isClassic(this.props) ? undefined : this.id
  }

  /**
   * Returns the unique identifier of the field.
   *
   * Возвращает уникальный идентификатор поля.
   * @returns unique identifier / уникальный идентификатор
   */
  get id(): string {
    return isFilledOrNumber(this.props.id) ? String(this.props.id) : this.elementIdDefault
  }

  /**
   * Returns the tag name for the inline body title text element.
   * Uses `<label>` only for non-classic fields with a non-empty label so raw DOM label text excludes icon ligatures.
   *
   * Возвращает название тега для встроенного элемента текста заголовка в теле поля.
   * Использует `<label>` только для не-classic полей с непустой меткой, чтобы сырой текст DOM метки не включал лигатуры иконок.
   * @returns inline title tag name / название тега встроенного заголовка
   */
  get labelTag(): 'label' | 'span' {
    return (
      !FieldElement.isClassic(this.props)
      && (isFilled(this.props.label, true) || isNumber(this.props.label))
    )
      ? 'label'
      : 'span'
  }

  /**
   * Returns the root container tag name for the field.
   *
   * Возвращает название корневого тега-контейнера поля.
   * @returns root tag name / название корневого тега
   */
  get tag(): 'div' {
    return 'div'
  }

  /**
   * Checks if a validation error needs to be displayed.
   *
   * Проверяет, надо ли выводить ошибку валидации.
   * @returns true if validation should be shown / true, если ошибка должна отображаться
   */
  isValidation(): boolean {
    return Boolean(
      this.isShowMessage()
      && isFilled(this.props.validationMessage, true)
    )
  }

  /**
   * Checks if a warning state needs to be displayed (validation errors take precedence).
   *
   * Проверяет, надо ли отображать состояние предупреждения (ошибка валидации имеет приоритет).
   * @returns true if warning should be shown / true, если предупреждение должно отображаться
   */
  isWarning(): boolean {
    return Boolean(
      this.isShowMessage()
      && (
        this.props.warning
        || isFilled(this.props.warningMessage, true)
      )
      && !this.isValidation()
    )
  }

  /**
   * Updates the input element reference.
   *
   * Обновляет ссылку на элемент ввода.
   */
  readonly update = (): void => {
    this.inputElement.value = this.element.value
      ?.querySelector<HTMLInputElement>('[data-length]') ?? undefined
  }

  /**
   * Checks whether field messages can be displayed for the current interactivity state.
   *
   * Проверяет, могут ли сообщения поля отображаться в текущем состоянии интерактивности.
   * @returns true if messages are allowed / true, если отображение сообщений разрешено
   */
  protected isShowMessage(): boolean {
    return Boolean(
      this.props.forceShowMessage
      || (
        !this.props.readonly
        && !this.props.disabled
      )
    )
  }
}
