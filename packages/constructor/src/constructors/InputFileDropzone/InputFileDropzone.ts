import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  getElementId,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'

import { DropzoneInclude } from '../Dropzone'
import { FieldLabelInclude } from '../FieldLabel'
import { FieldMessageInclude } from '../FieldMessage'

import { InputFileDropzoneEvent } from './InputFileDropzoneEvent'
import { InputFileDropzoneFiles } from './InputFileDropzoneFiles'

import type { AriaList } from '../../types/ariaTypes'
import type { InputFileDropzoneProps } from './props'
import type {
  InputFileDropzoneComponents,
  InputFileDropzoneEmits,
  InputFileDropzoneExpose,
  InputFileDropzoneSlots
} from './types'

/** InputFileDropzone dependency constructors type / Тип конструкторов зависимостей InputFileDropzone */
export type InputFileDropzoneConstructors = {
  /** Dropzone controller constructor / Конструктор контроллера области сброса */
  dropzone: typeof DropzoneInclude
  /** Event handler constructor / Конструктор обработчика событий */
  eventItem: typeof InputFileDropzoneEvent
  /** File state manager constructor / Конструктор менеджера файлов */
  files: typeof InputFileDropzoneFiles
  /** Field label controller constructor / Конструктор контроллера метки поля */
  label: typeof FieldLabelInclude
  /** Field message controller constructor / Конструктор контроллера сообщения поля */
  message: typeof FieldMessageInclude
  /** Text translations controller constructor / Конструктор контроллера текстовых переводов */
  text: typeof TextInclude
}

/**
 * Main orchestrator class for managing file dropzone input, drag-and-drop, and file addition events.
 *
 * Главный класс-оркестратор для управления областью сброса файлов, перетаскиванием и событиями добавления файлов.
 */
export class InputFileDropzone extends DesignLogicAbstract<
  HTMLDivElement,
  InputFileDropzoneComponents,
  InputFileDropzoneEmits,
  InputFileDropzoneSlots,
  InputFileDropzoneProps,
  InputFileDropzoneConstructors
> {
  /** Unique identifier for linking FieldLabel with the underlying file input / Уникальный идентификатор для связи FieldLabel с внутренним полем выбора файла */
  protected readonly inputId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<InputFileDropzoneConstructors> = {
    dropzone: {
      item: DropzoneInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getDropzoneExtra()
      ]
    },
    eventItem: {
      item: InputFileDropzoneEvent,
      parameters: () => [
        () => this.i('dropzone'),
        () => this.i('files')
      ]
    },
    files: {
      item: InputFileDropzoneFiles,
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    label: {
      item: FieldLabelInclude,
      canCreate: () => FieldLabelInclude.is(this.props, undefined, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          isSkeleton: this.props.isSkeleton,
          for: this.getInputId()
        })
      ]
    },
    message: {
      item: FieldMessageInclude,
      canCreate: () => FieldMessageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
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
   * @param constructors dependency injection overrides object / объект переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<InputFileDropzoneProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<InputFileDropzoneComponents, InputFileDropzoneProps>,
    slots?: InputFileDropzoneSlots,
    emits?: ConstrEmit<InputFileDropzoneEmits>,
    constructors?: Partial<InputFileDropzoneConstructors>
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
  }

  /**
   * Returns accessibility ARIA attributes for the component.
   *
   * Возвращает атрибуты доступности ARIA для компонента.
   * @returns object containing ARIA attributes / объект, содержащий ARIA-атрибуты
   */
  get aria(): AriaList {
    const hasLabel = FieldLabelInclude.is(this.props, undefined, this.slots)

    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.labelledby(
        hasLabel
          ? this.callInstance('label', item => item.labelId)
          : undefined
      ),
      ...AriaStaticInclude.describedby(
        this.callInstance('message', item => item.id)
      )
    }
  }

  /**
   * Returns exposed properties and methods of the component.
   *
   * Возвращает открытые свойства и методы компонента.
   * @returns exposed API object / объект открытого API
   */
  get expose(): InputFileDropzoneExpose {
    return {
      open: () => this.i('eventItem').open()
    }
  }

  /**
   * Builds reactive extra bindings passed to DropzoneInclude.
   *
   * Формирует реактивные дополнительные привязки, передаваемые в DropzoneInclude.
   * @returns dropzone extra bindings / дополнительные привязки области сброса
   */
  protected getDropzoneExtra(): ConstrBind {
    const inputAttrs = this.getDropzoneInputAttrs()

    return {
      accept: this.props.accept,
      multiple: this.props.multiple,
      disabled: this.props.disabled,
      readonly: this.props.readonly,
      isSkeleton: this.props.isSkeleton,
      textDropzone: this.i('text').dropzone,
      ...(inputAttrs ? { inputAttrs } : {}),
      onInput: this.i('eventItem').onDropzoneInput
    }
  }

  /**
   * Builds accessibility and label-linking attributes for the internal file input
   * when external `dropzoneAttrs.inputAttrs` are not provided.
   *
   * Формирует атрибуты доступности и связи с меткой для внутреннего файлового поля,
   * когда внешние `dropzoneAttrs.inputAttrs` не переданы.
   * @returns input attributes object or undefined / объект атрибутов поля ввода или undefined
   */
  protected getDropzoneInputAttrs(): ConstrBind | undefined {
    if (this.props.dropzoneAttrs?.inputAttrs) {
      return undefined
    }

    const inputAttrs: ConstrBind = {}

    if (FieldLabelInclude.is(this.props, undefined, this.slots)) {
      inputAttrs.id = this.inputId
    }

    const messageId = this.callInstance('message', item => item.id)

    if (messageId) {
      inputAttrs['aria-describedby'] = messageId

      const validationMessage = this.callInstance(
        'message',
        item => item.binds.value.validationMessage
      )

      if (isFilled(validationMessage, true)) {
        inputAttrs['aria-invalid'] = 'true'
      }
    }

    return Object.keys(inputAttrs).length > 0 ? inputAttrs : undefined
  }

  /**
   * Resolves the input ID used by FieldLabel's `for` attribute without emitting dangling references.
   *
   * Возвращает идентификатор поля ввода для атрибута `for` в FieldLabel без создания висячих ссылок.
   * @returns resolved input ID or undefined / разрешённый ID поля ввода или undefined
   */
  protected getInputId(): string | undefined {
    const inputAttrs = this.props.dropzoneAttrs?.inputAttrs

    if (inputAttrs) {
      return isString(inputAttrs.id) && isFilled(inputAttrs.id)
        ? inputAttrs.id
        : undefined
    }

    return this.inputId
  }
}
