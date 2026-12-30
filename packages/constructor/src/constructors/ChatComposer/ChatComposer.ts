import { ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'

import { ButtonInclude } from '../Button'

import { ChatComposerEditor } from './ChatComposerEditor'
import { ChatComposerFiles } from './ChatComposerFiles'
import { ChatComposerKeyboard } from './ChatComposerKeyboard'
import { ChatComposerValue } from './ChatComposerValue'

import type { AriaList } from '../../types/ariaTypes'
import type { ChatQuoteItem } from '../ChatQuote'
import type { ChatComposerSegment, ChatComposerSlotData } from './basicTypes'
import type { ChatComposerProps } from './props'
import type {
  ChatComposerComponents,
  ChatComposerEmits,
  ChatComposerSlots
} from './types'

/** ChatComposer dependency constructors type / Тип конструкторов зависимостей ChatComposer */
export type ChatComposerConstructors = {
  /** Attach button include constructor / Конструктор включения кнопки прикрепления */
  buttonAttach: typeof ButtonInclude
  /** Submit or stop button include constructor / Конструктор включения кнопки отправки или остановки */
  buttonSubmit: typeof ButtonInclude
  /** Built-in contenteditable inline-token editor constructor / Конструктор встроенного contenteditable-редактора */
  editor: typeof ChatComposerEditor
  /** File attachment controller constructor / Конструктор контроллера прикрепления файлов */
  files: typeof ChatComposerFiles
  /** Keyboard interaction handler constructor / Конструктор обработчика клавиатуры */
  keyboard: typeof ChatComposerKeyboard
  /** Model value synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<string>
  /** Text localization controller constructor / Конструктор контроллера локализации текста */
  text: typeof TextInclude
  /** Text value and submission controller constructor / Конструктор контроллера текста и отправки */
  value: typeof ChatComposerValue
}

/**
 * ChatComposer orchestrator class coordinating message text input, inline/block quotes,
 * file attachments (picker, drag-and-drop, clipboard paste), send/stop toggle, and keyboard shortcuts.
 *
 * Класс-оркестратор ChatComposer: координирует ввод сообщения, строчные/блочные цитаты,
 * прикрепление файлов (диалог, перетаскивание, вставка из буфера), отправку/остановку и горячие клавиши.
 */
export class ChatComposer extends DesignLogicAbstract<
  HTMLDivElement,
  ChatComposerComponents,
  ChatComposerEmits,
  ChatComposerSlots,
  ChatComposerProps,
  ChatComposerConstructors
> {
  /** Reference to the rendered textarea element or TextareaAutosize component / Ссылка на элемент textarea или компонент TextareaAutosize */
  readonly inputElement = ref<HTMLTextAreaElement | { elementHtml?: HTMLTextAreaElement, toFocus?: () => void } | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ChatComposerConstructors> = {
    buttonAttach: {
      item: ButtonInclude,
      canCreate: () => Boolean(this.props.attachable !== false),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          icon: this.props.iconAttach,
          disabled: !this.i('files').isAttachable(),
          onClick: this.i('files').openPicker,
          ...AriaStaticInclude.label(this.i('text').attachFile)
        }),
        'attachButton'
      ]
    },
    buttonSubmit: {
      item: ButtonInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          icon: this.props.streaming ? this.props.iconStop : this.props.iconSend,
          disabled: this.props.streaming
            ? Boolean(this.props.disabled)
            : !this.i('value').canSubmit(),
          onClick: this.i('value').submit,
          ...AriaStaticInclude.label(this.props.streaming ? this.i('text').stop : this.i('text').send)
        }),
        'submitButton'
      ]
    },
    editor: {
      item: ChatComposerEditor,
      canCreate: () => this.isRichEditor(),
      conditions: () => this.isRichEditor(),
      parameters: () => [
        this.props,
        () => this.i('files'),
        () => this.i('value'),
        this.emits
      ]
    },
    files: {
      item: ChatComposerFiles,
      conditions: () => true,
      parameters: () => [
        this.props,
        this.emits
      ]
    },
    keyboard: {
      item: ChatComposerKeyboard,
      parameters: () => [
        this.props,
        () => this.i('value'),
        this.emits
      ]
    },
    model: {
      item: ModelInclude<string>,
      parameters: () => [
        'value',
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    value: {
      item: ChatComposerValue,
      conditions: () => true,
      parameters: () => [
        this.props,
        () => this.isRichEditor() ? this.callInstance('editor', item => item) : undefined,
        () => this.i('model'),
        this.emits
      ]
    }
  }

  /**
   * Returns ARIA attributes for the composer root container.
   *
   * Возвращает ARIA-атрибуты для корневого контейнера композера.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {}
  }

  /**
   * Returns root container bindings including drag-and-drop listeners.
   *
   * Возвращает привязки корневого контейнера, включая обработчики перетаскивания файлов.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const files = this.i('files')

    return {
      ...this.aria,
      onDragenter: files.onDragEnter,
      onDragover: files.onDragOver,
      onDragleave: files.onDragLeave,
      onDrop: files.onDrop
    }
  }

  /**
   * Returns dynamic status classes for the composer container.
   *
   * Возвращает динамические классы состояний контейнера композера.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('enter')]: this.i('files').dragging.value
    }
  }

  /**
   * Returns scoped data passed into composer slots.
   *
   * Возвращает данные, передаваемые в слоты композера.
   * @returns slot data / данные слота
   */
  get slotData(): ChatComposerSlotData {
    const valueController = this.i('value')
    const filesController = this.i('files')

    return {
      value: valueController.getValue(),
      quotes: [...(this.props.quotes ?? [])],
      attachments: [...(this.props.attachments ?? [])],
      canSubmit: valueController.canSubmit(),
      streaming: Boolean(this.props.streaming),
      dragging: filesController.dragging.value,
      disabled: Boolean(this.props.disabled),
      openFilePicker: filesController.openPicker,
      submit: valueController.submit,
      stop: valueController.stop
    }
  }

  /**
   * Checks whether the built-in contenteditable inline-token editor should be active.
   *
   * Проверяет, активен ли встроенный contenteditable-редактор строчных токенов.
   * @returns true when quoteInline is enabled without a custom quotes slot / true при quoteInline без слота quotes
   */
  isRichEditor(): boolean {
    return Boolean(this.props.quoteInline) && !this.slots?.quotes
  }

  /**
   * Returns bindings for the native textarea element.
   *
   * Возвращает привязки для нативного элемента textarea.
   * @returns textarea bindings / привязки textarea
   */
  getInputBinds(): ConstrBind {
    const placeholder = this.getPlaceholder()

    return {
      rows: this.props.rows ?? 1,
      placeholder,
      maxlength: this.props.maxlength,
      disabled: this.props.disabled || undefined,
      readonly: this.props.readonly || undefined,
      ...AriaStaticInclude.label(placeholder),
      onKeydown: this.i('keyboard').onKeydown,
      onPaste: this.i('files').onPaste,
      onFocus: this.onFocus,
      onBlur: this.onBlur
    }
  }

  /**
   * Resolves placeholder text from prop or localized TextInclude default.
   *
   * Разрешает текст плейсхолдера из пропа или локализованного значения TextInclude.
   * @returns placeholder string / строка плейсхолдера
   */
  getPlaceholder(): string | undefined {
    return isFilled(this.props.placeholder)
      ? this.props.placeholder
      : this.i('text').chatInput
  }

  /**
   * Resolves a deterministic key for a quote item.
   *
   * Возвращает детерминированный ключ для элемента цитаты.
   * @param quote quote item / объект цитаты
   * @param index quote index / индекс цитаты
   * @returns stable key / стабильный ключ
   */
  getQuoteKey(quote: ChatQuoteItem, index: number): string {
    return ChatComposerEditor.getQuoteKey(quote, index)
  }

  /**
   * Returns ordered segments of text and inline quotes.
   *
   * Возвращает упорядоченные сегменты текста и строчных цитат.
   * @returns ordered segments / упорядоченные сегменты
   */
  getSegments(): ChatComposerSegment[] {
    return this.i('value').getSegments()
  }

  /**
   * Removes focus from the active text input or inline editor.
   *
   * Снимает фокус с активного поля ввода или строчного редактора.
   */
  readonly blur = (): void => {
    if (this.isRichEditor()) {
      this.callInstance('editor', item => item.blur())
      return
    }

    const target = this.inputElement.value

    if (!target) {
      return
    }

    if ('blur' in target && typeof target.blur === 'function') {
      target.blur()
      return
    }

    if ('elementHtml' in target) {
      target.elementHtml?.blur()
    }
  }

  /**
   * Focuses the active text input or inline editor.
   *
   * Переводит фокус на активное поле ввода или строчный редактор.
   */
  readonly focus = (): void => {
    if (this.isRichEditor()) {
      this.callInstance('editor', item => item.focus())
      return
    }

    const target = this.inputElement.value

    if (!target) {
      return
    }

    if ('toFocus' in target && typeof target.toFocus === 'function') {
      target.toFocus()
      return
    }

    if ('focus' in target && typeof target.focus === 'function') {
      target.focus()
      return
    }

    if ('elementHtml' in target) {
      target.elementHtml?.focus()
    }
  }

  /**
   * Forwards textarea blur event.
   *
   * Пробрасывает событие потери фокуса textarea.
   * @param event focus event / событие фокуса
   */
  readonly onBlur = (event: FocusEvent): void => {
    this.emits?.('blur', event)
  }

  /**
   * Forwards textarea focus event.
   *
   * Пробрасывает событие получения фокуса textarea.
   * @param event focus event / событие фокуса
   */
  readonly onFocus = (event: FocusEvent): void => {
    this.emits?.('focus', event)
  }

  /**
   * Emits quoteClick when a quote inside the composer is clicked.
   *
   * Отправляет событие quoteClick при клике по цитате в композере.
   * @param quote quote item / объект цитаты
   */
  readonly onQuoteClick = (quote: ChatQuoteItem): void => {
    this.emits?.('quoteClick', quote)
  }

  /**
   * Emits removeQuote when a quote remove trigger is activated.
   *
   * Отправляет событие removeQuote при удалении цитаты.
   * @param quote quote item / объект цитаты
   * @param index quote index / индекс цитаты
   */
  readonly onRemoveQuote = (quote: ChatQuoteItem, index: number): void => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.emits?.('removeQuote', quote, index)
  }
}
