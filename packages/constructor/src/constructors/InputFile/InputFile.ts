import { mergeProps, nextTick, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  getElementId,
  getObjectNoUndefined,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { FieldAttributesInclude } from '../../classes/Field/FieldAttributesInclude'
import { FieldChangeInclude } from '../../classes/Field/FieldChangeInclude'
import { FieldCodeInclude } from '../../classes/Field/FieldCodeInclude'
import { FieldElementInclude } from '../../classes/Field/FieldElementInclude'
import { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import { FieldFormInclude } from '../../classes/Field/FieldFormInclude'
import { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'
import { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import { TextInclude } from '../../classes/TextInclude'

import { FieldLabelInclude } from '../FieldLabel'
import { FieldMessageInclude } from '../FieldMessage'
import { InputFileDropzoneInclude } from '../InputFileDropzone'

import { InputFileCounter } from './InputFileCounter'
import { InputFileEvent } from './InputFileEvent'
import { InputFileFiles } from './InputFileFiles'
import { InputFileList } from './InputFileList'
import { InputFileValidation } from './InputFileValidation'

import type { AriaList } from '../../types/ariaTypes'
import type { InputFileValue } from './basicTypes'
import type { InputFileProps } from './props'
import type { InputFileComponents, InputFileEmits, InputFileSlots } from './types'

/** InputFile dependency constructors type / Тип конструкторов зависимостей InputFile */
export type InputFileConstructors = {
  /** Field attributes constructor / Конструктор атрибутов поля */
  attributes: typeof FieldAttributesInclude
  /** Field change constructor / Конструктор изменения поля */
  change: typeof FieldChangeInclude
  /** Field code constructor / Конструктор кода поля */
  code: typeof FieldCodeInclude
  /** File counter constructor / Конструктор счётчика файлов */
  counter: typeof InputFileCounter
  /** Drop zone include constructor / Конструктор подключения области сброса */
  dropzone: typeof InputFileDropzoneInclude
  /** Field element constructor / Конструктор элемента поля */
  elementItem: typeof FieldElementInclude
  /** Field event constructor / Конструктор событий поля */
  event: typeof FieldEventInclude
  /** User action handler constructor / Конструктор обработчика действий пользователя */
  eventItem: typeof InputFileEvent
  /** File list manager constructor / Конструктор менеджера списка файлов */
  files: typeof InputFileFiles
  /** Field form constructor / Конструктор формы поля */
  form: typeof FieldFormInclude
  /** Field label constructor / Конструктор метки поля */
  label: typeof FieldLabelInclude
  /** File item list include constructor / Конструктор подключения списка элементов файлов */
  list: typeof InputFileList
  /** Field message constructor / Конструктор сообщения поля */
  message: typeof FieldMessageInclude
  /** Localized text strings constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
  /** Field validation constructor / Конструктор валидации поля */
  validation: typeof InputFileValidation
  /** Field value constructor / Конструктор значения поля */
  value: typeof FieldValueInclude<InputFileValue>
}

/**
 * Main orchestrator class of the field for several files: a drop zone on top and the list of files below.
 *
 * Главный класс-оркестратор поля для нескольких файлов: сверху область сброса, ниже список файлов.
 */
export class InputFile extends DesignLogicAbstract<
  HTMLDivElement,
  InputFileComponents,
  InputFileEmits,
  InputFileSlots,
  InputFileProps,
  InputFileConstructors
> {
  /** Unique identifier of the file input / Уникальный идентификатор поля выбора файлов */
  readonly inputId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<InputFileConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        undefined,
        undefined,
        undefined,
        'file'
      ]
    },
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
    code: {
      item: FieldCodeInclude,
      parameters: () => [this.props]
    },
    counter: {
      item: InputFileCounter,
      parameters: () => [
        this.props,
        () => this.i('files'),
        () => this.i('text')
      ]
    },
    dropzone: {
      item: InputFileDropzoneInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getDropzoneExtra()
      ]
    },
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [
        this.props,
        this.element
      ]
    },
    event: FieldEventInclude.getConstrItem(
      this.props,
      this.i.bind(this),
      this.emits,
      () => this.callInstance('form', item => item)
    ),
    eventItem: {
      item: InputFileEvent,
      parameters: () => [
        () => this.i('dropzone'),
        () => this.i('event'),
        () => this.i('files'),
        this.focusItem,
        this.emits
      ]
    },
    files: {
      item: InputFileFiles,
      parameters: () => [
        this.props,
        () => this.i('value'),
        this.inputId
      ]
    },
    form: FieldFormInclude.getConstrItem(
      this.props,
      this.i.bind(this),
      () => this.focus()
    ),
    label: {
      item: FieldLabelInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          isSkeleton: this.props.isSkeleton
        }),
        undefined,
        () => this.getInputId()
      ]
    },
    list: {
      item: InputFileList,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.i('eventItem'),
        () => this.i('files')
      ]
    },
    message: {
      item: FieldMessageInclude,
      parameters: () => [
        this.i('counter').getMessageProps,
        this.naming,
        this.components,
        undefined,
        undefined,
        () => this.i('validation').message,
        true
      ]
    },
    text: TextInclude.getConstrItem(this.props),
    validation: {
      ...FieldValidationInclude.getConstrItem(
        this.props,
        this.i.bind(this),
        this.isMounted
      ),
      item: InputFileValidation
    },
    value: {
      item: FieldValueInclude<InputFileValue>,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        undefined,
        false
      ]
    }
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<InputFileProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<InputFileComponents, InputFileProps>,
    slots?: InputFileSlots,
    emits?: ConstrEmit<InputFileEmits>,
    constructors?: Partial<InputFileConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.i('event')
    this.i('validation')
    this.callInstance('form', item => item)
  }

  /**
   * Computed ARIA attributes for the root container.
   *
   * Вычисляемые ARIA-атрибуты для корневого контейнера.
   * @returns ARIA attribute object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    const hasLabel = FieldLabelInclude.is(this.props, undefined, this.slots)

    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.labelledby(
        hasLabel
          ? this.i('label').labelId
          : undefined
      ),
      ...AriaStaticInclude.describedby(this.i('message').id)
    }
  }

  /**
   * Removes all files. Every call sets a new empty list, so that changes made to an earlier one do not return.
   *
   * Удаляет все файлы. Каждый вызов устанавливает новый пустой список, чтобы изменения прежнего не возвращались.
   */
  readonly clear = (): void => {
    this.i('event').onValue([])
  }

  /**
   * Moves keyboard focus to the file input of the drop zone.
   *
   * Переводит фокус ввода на поле выбора файлов в области сброса.
   */
  focus(): void {
    this.i('elementItem').focus('input[type="file"]')
  }

  /**
   * Moves keyboard focus to the file at the passed position, to the last file when there is none there,
   * or to the file input when the list is empty. Used after an action that removes the pressed button,
   * so that the keyboard position is not lost.
   *
   * Переводит фокус на файл в переданной позиции, на последний файл, если там его нет,
   * или на поле выбора файлов, если список пуст. Используется после действия, убирающего нажатую кнопку,
   * чтобы не терялась позиция клавиатуры.
   * @param index position in the list / позиция в списке
   */
  readonly focusItem = async (index: number): Promise<void> => {
    await nextTick()

    const items = this.element.value?.querySelectorAll<HTMLElement>(`.${this.naming.getSubClass('item')}`)
    const item = items?.[Math.min(index, items.length - 1)]

    if (item) {
      item.focus()
    } else {
      this.focus()
    }
  }

  /**
   * Builds reactive bindings passed to the drop zone.
   *
   * Формирует реактивные привязки, передаваемые в область сброса.
   * @returns drop zone bindings / привязки области сброса
   */
  protected getDropzoneExtra(): ConstrBind {
    return getObjectNoUndefined({
      disabled: this.props.disabled,
      readonly: this.props.readonly,
      isSkeleton: this.props.isSkeleton,
      dropzoneLabel: this.props.dropzoneLabel,
      dropzoneDescription: this.props.dropzoneDescription,
      dropzoneIcon: this.props.dropzoneIcon,
      dropzoneAttrs: mergeProps(
        this.props.dropzoneAttrs ?? {},
        { inputAttrs: this.getInputAttrs() }
      ),
      onAdd: this.i('eventItem').onAdd,
      onReject: this.i('eventItem').onReject
    })
  }

  /**
   * Builds attributes of the native file input. The native input holds only the last selection, not the list,
   * so it gets neither `name` (a native form submission would send files that are already removed)
   * nor `required` (it is replaced by `aria-required`). Both can be set back by `dropzoneAttrs.inputAttrs`.
   *
   * Формирует атрибуты нативного поля выбора файлов. Нативное поле хранит только последний выбор, а не список,
   * поэтому не получает ни `name` (нативная отправка формы передала бы уже удалённые файлы),
   * ни `required` (заменён на `aria-required`). Оба можно вернуть через `dropzoneAttrs.inputAttrs`.
   * @returns input attributes / атрибуты поля ввода
   */
  protected getInputAttrs(): ConstrBind {
    const attrs = this.i('attributes').listForInput
    const required = attrs.required

    delete attrs.name
    delete attrs.required

    return mergeProps(
      attrs,
      getObjectNoUndefined({
        'id': this.inputId,
        'aria-required': required ? 'true' : undefined,
        'aria-describedby': this.i('message').id || undefined,
        'aria-invalid': this.i('validation').message ? 'true' : undefined,
        'onFocus': this.i('event').onFocus,
        'onBlur': this.i('event').onBlur
      }),
      this.props.dropzoneAttrs?.inputAttrs ?? {}
    )
  }

  /**
   * Returns the identifier of the file input, taking a custom one from `dropzoneAttrs` into account.
   *
   * Возвращает идентификатор поля выбора файлов с учётом заданного в `dropzoneAttrs`.
   * @returns input identifier / идентификатор поля ввода
   */
  protected getInputId(): string {
    const id = this.props.dropzoneAttrs?.inputAttrs?.id

    return isString(id) && isFilled(id)
      ? id
      : this.inputId
  }
}
