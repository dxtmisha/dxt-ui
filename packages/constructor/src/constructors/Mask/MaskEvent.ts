// ai-none

import {
  ErrorCenter,
  eventStopPropagation,
  getClipboardData,
  isAutofillElement,
  isAutofillEvent,
  isEventStopped,
  isMetaKey,
  writeClipboardData
} from '@dxtmisha/functional'

import type { MaskBuffer } from './MaskBuffer'
import type { MaskCharacterLength } from './MaskCharacterLength'
import type { MaskControl } from './MaskControl'
import type { MaskData } from './MaskData'
import type { MaskEmit } from './MaskEmit'
import type { MaskFocus } from './MaskFocus'
import type { MaskRight } from './MaskRight'
import type { MaskSelection } from './MaskSelection'
import type { MaskValueBasic } from './MaskValueBasic'

import type { MaskEventSelection } from './basicTypes'

/** Arrow navigation key names / Названия клавиш навигации стрелками */
const ARROW_KEYS = /* #__PURE__ */ new Set([
  'ArrowUp',
  'ArrowRight',
  'ArrowDown',
  'ArrowLeft'
])
/** InputEvent inputTypes not produced by handled physical keydown events / Типы InputEvent, не вызываемые обработанным клавиатурным вводом */
const NON_KEYBOARD_INPUT_TYPES = /* #__PURE__ */ new Set([
  'insertFromDrop',
  'insertReplacementText',
  'historyUndo',
  'historyRedo'
])

/**
 * Class for working with events.
 *
 * Класс для работы с событиями.
 */
export class MaskEvent {
  /** Change flag / Флаг изменения */
  protected change: boolean = false
  /** Unidentified selection data / Данные неопознанного выделения */
  protected unidentified?: MaskEventSelection
  /** Active IME composition flag (guards browsers that omit event.isComposing) / Флаг активной IME-композиции (для браузеров, где event.isComposing может быть false) */
  protected isComposing: boolean = false
  /** Keydown event presence flag / Флаг наличия события нажатия клавиши */
  protected isKeydown: boolean = false
  /** Paste event presence flag / Флаг наличия события вставки */
  protected isPaste: boolean = false
  /** Token invalidating stale async paste completions after blur/focus or overlapping paste / Токен, отменяющий устаревшие асинхронные вставки после blur/focus или новой вставки */
  protected pasteToken: number = 0
  /** Skips emitting input on beforeinput when a handled keydown was a no-op / Пропускает отправку input в beforeinput, если обработанное нажатие не изменило значение */
  protected skipChange: boolean = false

  /**
   * Constructor
   *
   * Конструктор
   * @param buffer object for managing cached input data / объект управления кешированными вводимыми данными
   * @param characterLength object for managing input length / объект управления длиной ввода
   * @param control object for managing input control state / объект для управления состоянием ввода
   * @param data object for managing input / объект для управления вводом
   * @param emit object for handling callback events / объект для работы с обратными событиями
   * @param focus object for handling input field focus / объект для работы с фокусировкой поля ввода
   * @param right object for right alignment / объект для выравнивания направо
   * @param selection object for managing cursor position / объект для управления положением курсора
   * @param valueBasic object for working with base values / объект для работы с базовыми значениями
   */
  constructor(
    protected readonly buffer: () => MaskBuffer,
    protected readonly characterLength: () => MaskCharacterLength,
    protected readonly control: () => MaskControl,
    protected readonly data: () => MaskData,
    protected readonly emit: () => MaskEmit,
    protected readonly focus: () => MaskFocus,
    protected readonly right: () => MaskRight,
    protected readonly selection: () => MaskSelection,
    protected readonly valueBasic: () => MaskValueBasic
  ) {
  }

  /**
   * Intercept animation start event to detect browser autofill.
   *
   * Перехват события начала анимации для определения автозаполнения браузером.
   * @param event invoked event / вызываемое событие
   */
  readonly onAnimationstart = (event: AnimationEvent): void => {
    if (
      isEventStopped(event)
      || this.isBlocked(event)
    ) {
      return
    }

    if (event.animationName.includes('autofill')) {
      const target = event.target as HTMLInputElement

      if (target?.value) {
        this.data().reset(target.value)
        this.makeChange(event)
      }
    }
  }

  /**
   * Intercepting the event before data modification.
   *
   * Перехват события перед изменением данных.
   * @param event invoked event / вызываемое событие
   */
  readonly onBeforeinput = (event: InputEvent): void => {
    this.emit()
      .set('beforeinput', event)
      .go()

    if (
      event.defaultPrevented
      || this.isBlocked(event)
    ) {
      return
    }

    if (
      !event.isComposing
      && !this.isComposing
      && this.isKeydown
      && !this.unidentified
      && !NON_KEYBOARD_INPUT_TYPES.has(event.inputType)
    ) {
      if (!this.skipChange) {
        this.makeChange(event)
      }

      this.skipChange = false
      if (event.cancelable) {
        this.isKeydown = false
      }
      eventStopPropagation(event)
    }
  }

  /**
   * Capture of the event when focus is lost.
   *
   * Перехват события при потере фокуса.
   * @param event event object / объект события
   */
  readonly onBlur = (event: FocusEvent): void => {
    this.isComposing = false
    this.isPaste = false
    this.pasteToken++
    this.resetKeyState()

    const flushed = this.data().flushBuffer()

    if (this.change || flushed) {
      this.change = false
      this.emit()
        .setType('change')
        .go()
    }

    this.focus().out()
    this.emit()
      .set('blur', event)
      .go()
  }

  /**
   * Intercept change event (autocomplete support).
   *
   * Перехват события изменения (поддержка автозаполнения).
   * @param event invoked event / вызываемое событие
   */
  readonly onChange = (event: Event): void => {
    if (this.isBlocked(event)) {
      return
    }

    const target = event.target as HTMLInputElement

    this.change = false
    this.data().reset(target.value)
    this.emit()
      .set('change', event)
      .go()
  }

  /**
   * Intercept click to adjust selection if needed.
   *
   * Перехват клика для корректировки выделения при необходимости.
   * @param event invoked event / вызываемое событие
   */
  readonly onClick = (event: MouseEvent): void => {
    this.makeToEnd(event)
    this.makeToStart(event)
  }

  /**
   * Intercept composition end event to apply finalized IME input.
   *
   * Перехват завершения IME-композиции для применения итогового ввода.
   * @param event invoked event / вызываемое событие
   */
  readonly onCompositionend = (event: CompositionEvent): void => {
    this.isComposing = false

    if (this.isBlocked(event)) {
      this.unidentified = undefined
      this.isKeydown = false
      this.skipChange = false
      return
    }

    const target = event.target as HTMLInputElement

    this.data().reset(target.value)
    this.makeChange(event)
    this.unidentified = undefined
    this.isKeydown = false
  }

  /**
   * Intercept composition start event to track active IME composition.
   *
   * Перехват начала IME-композиции для отслеживания активного составного ввода.
   * @param event invoked event / вызываемое событие
   */
  readonly onCompositionstart = (event: CompositionEvent): void => {
    if (this.isBlocked(event)) {
      return
    }

    this.isComposing = true
    this.isKeydown = false
    this.unidentified = undefined
    this.skipChange = false
  }

  /**
   * Intercept cut event (context menu, Shift+Delete, Edit -> Cut).
   *
   * Перехват события вырезания (контекстное меню, Shift+Delete, «Правка → Вырезать»).
   * @param event invoked event / вызываемое событие
   */
  readonly onCut = (event: ClipboardEvent): void => {
    if (
      isEventStopped(event)
      || this.isBlocked(event)
    ) {
      return
    }

    const info = this.getSelectionInfo(event)

    if (!this.isSelection(info)) {
      return
    }

    eventStopPropagation(event)
    this.performCut(event, info)
  }

  /**
   * Capture of the event in focus.
   *
   * Перехват события при получении фокуса.
   * @param event event object / объект события
   */
  readonly onFocus = (event: FocusEvent): void => {
    this.change = false
    this.isPaste = false
    this.pasteToken++
    this.resetKeyState()
    this.focus().in()

    this.checkAutofill(event)

    this.emit()
      .set('focus', event)
      .go()
  }

  /**
   * Intercepting the event during data modification.
   *
   * Перехват события при изменении данных.
   * @param event invoked event / вызываемое событие
   */
  readonly onInput = (event: InputEvent): void => {
    const target = event.target as HTMLInputElement

    if (
      isEventStopped(event)
      || this.isBlocked(event)
    ) {
      this.unidentified = undefined
      this.isKeydown = false
      this.skipChange = false
      return
    }

    if (event.isComposing || this.isComposing) {
      return
    }

    if (this.isPaste) {
      this.isPaste = false
      this.isKeydown = false
      return
    }

    if (this.isAutofillEvent(event, target)) {
      this.data().reset(target.value)
      this.makeChange(event)
      this.unidentified = undefined
      this.isKeydown = false
      return
    }

    if (this.unidentified) {
      const isDeleted = this.unidentified.length > Array.from(target.value).length
        || this.unidentified.start !== this.unidentified.end

      if (isDeleted) {
        this.data().pop(this.unidentified.start, this.unidentified.end)
      }

      if (event.data) {
        if (this.buffer().go(event.data)) {
          this.data().add(this.unidentified.start, event.data)
        }
      } else if (!isDeleted) {
        this.data().reset(target.value)
      }

      this.makeChange(event)
      this.unidentified = undefined
    }

    this.isKeydown = false
  }

  /**
   * Intercepting key press to get a character.
   *
   * Перехват нажатия клавиши для получения символа.
   * @param event invoked event / вызываемое событие
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.key === 'Enter'
      && !this.isBlocked(event)
    ) {
      this.data().flushBuffer()
    }

    const info = this.getSelectionInfo(event)
    const { start, end } = info

    this.emit()
      .set('keydown', event)
      .go()

    if (
      event.defaultPrevented
      || this.isBlocked(event)
    ) {
      this.isKeydown = false
      this.unidentified = undefined
      this.skipChange = false
      return
    }

    if (
      this.isCut(event)
      && this.isSelection(info)
    ) {
      eventStopPropagation(event)
      this.performCut(event, info)
      return
    }

    if (isMetaKey(event)) {
      return
    }

    if (this.isKey(event)) {
      if (event.key === 'Backspace') {
        if (start > 0 || start !== end) {
          this.isKeydown = true
          this.skipChange = false
          this.unidentified = undefined

          if (start !== end || start <= this.selection().getFirst()) {
            const beforeValue = this.control().basic.value
            this.data().pop(start, end)
            this.skipChange = beforeValue === this.control().basic.value
          } else {
            this.data().pop(start, end)
          }
        } else {
          this.resetKeyState()
        }
      } else if (event.key === 'Delete') {
        this.isKeydown = true
        this.skipChange = false
        this.unidentified = undefined

        if (start !== end) {
          const beforeValue = this.control().basic.value
          this.data().pop(start, end)
          this.skipChange = beforeValue === this.control().basic.value
        } else if (start < this.selection().getFirst()) {
          const firstKey = this.selection().getFirst()
          const beforeValue = this.control().basic.value
          this.data().pop(firstKey, firstKey)
          this.skipChange = beforeValue === this.control().basic.value
        } else {
          const nextKey = this.selection().getNextKey(start)

          if (
            nextKey !== undefined
            && nextKey < this.valueBasic().getLength()
          ) {
            const beforeValue = this.control().basic.value
            this.data().pop(nextKey, nextKey + 1)
            this.skipChange = beforeValue === this.control().basic.value
          } else {
            this.skipChange = true
          }
        }
      } else if (Array.from(event.key).length <= 1) {
        this.isKeydown = true
        this.skipChange = false
        this.unidentified = undefined

        if (start === end) {
          if (this.buffer().go(event.key)) {
            this.skipChange = !this.data().add(start, event.key)
          }
        } else {
          this.buffer().goStart()
          const beforeValue = this.control().basic.value
          const updated = this.data()
            .pop(start, end)
            .add(this.selection().getShift(), event.key)
          this.skipChange = !updated && beforeValue === this.control().basic.value
        }
      } else {
        this.resetKeyState()
      }
    } else {
      this.resetKeyState()
      this.unidentified = info
    }
  }

  /**
   * Intercept key release to check arrow presses.
   *
   * Перехват отпускания клавиши для проверки нажатия стрелок.
   * @param event invoked event / вызываемое событие
   */
  readonly onKeyup = (event: KeyboardEvent): void => {
    this.emit()
      .set('keyup', event)
      .go()

    if (isMetaKey(event)) {
      return
    }

    if (
      this.isKey(event)
      && ARROW_KEYS.has(event.key)
    ) {
      this.makeToEnd(event)
      this.makeToStart(event)
    }

    this.isKeydown = false
    this.skipChange = false
  }

  /**
   * Intercept paste event for inserting data from clipboard.
   *
   * Перехват события вставки данных из буфера обмена.
   * @param event invoked event / вызываемое событие
   */
  readonly onPaste = (event: ClipboardEvent): void => {
    if (
      isEventStopped(event)
      || this.isBlocked(event)
    ) {
      return
    }

    eventStopPropagation(event)
    this.isPaste = true
    const currentPasteToken = ++this.pasteToken
    const { start, end } = this.getSelectionInfo(event)

    getClipboardData(event)
      .then((data) => {
        if (
          !this.isPaste
          || this.pasteToken !== currentPasteToken
          || this.isBlocked(event)
        ) {
          return
        }

        const text = Array.from(data)

        if (start === end) {
          this.data().add(start, this.data().extra(text))
        } else {
          this.data()
            .pop(start, end)
            .add(this.selection().getShift(), this.data().extra(text))
        }

        this.makeChange(event)
        this.emit()
          .set('paste', event)
          .go()
      })
      .catch((error) => {
        ErrorCenter.on({
          group: 'clipboard',
          code: 'error',
          details: error
        })
      })
      .finally(() => {
        if (this.pasteToken === currentPasteToken) {
          this.isPaste = false
        }
      })
  }

  /**
   * Checks whether the input event was triggered by browser autofill or external insertion.
   *
   * Проверяет, вызвано ли событие ввода автозаполнением браузера или внешней вставкой.
   * @param event input event / событие ввода
   * @param target input element / элемент ввода
   * @returns is autofill event / является ли событием автозаполнения
   */
  protected isAutofillEvent(event: InputEvent, target: HTMLInputElement): boolean {
    return isAutofillEvent(event, target)
      || (!this.isKeydown && !this.unidentified)
  }

  /**
   * Checks whether the target input element is disabled or read-only.
   *
   * Проверяет, отключён ли целевой элемент ввода или находится ли в режиме только для чтения.
   * @param event invoked event / вызываемое событие
   * @returns true if input mutations must be blocked / true, если изменение значения должно быть заблокировано
   */
  protected isBlocked(event: Event): boolean {
    const target = event.target as HTMLInputElement | null
    return Boolean(target?.disabled || target?.readOnly)
  }

  /**
   * Was a cut operation performed.
   *
   * Была ли выполнена операция вырезания.
   * @param event invoked event / вызываемое событие
   * @returns true if cut operation / true, если операция вырезания
   */
  protected isCut(event: KeyboardEvent): boolean {
    return Boolean(
      event.key?.toLowerCase() === 'x'
      && !event.altKey
      && (
        event.metaKey
        || event.ctrlKey
      )
    )
  }

  /**
   * Checks key value in the event.
   *
   * Проверяет значение key в событии.
   * @param event invoked event / вызываемое событие
   * @returns true if key is identified / true, если клавиша определена
   */
  protected isKey(event: KeyboardEvent): boolean {
    return Boolean(
      !event.isComposing
      && !this.isComposing
      && event.key
      && event.key !== 'Unidentified'
      && event.key !== 'Process'
    )
  }

  /**
   * Was there a selection.
   *
   * Было ли выделение.
   * @param info selection data / данные выделения
   * @returns true if there is an active text selection / true, если есть активное выделение текста
   */
  protected isSelection(info: MaskEventSelection): boolean {
    const { start, end } = info
    return start !== end
  }

  /**
   * Getting data about selection on the event element.
   *
   * Получение данных о выделении у элемента события.
   * @param event invoked event / вызываемое событие
   * @returns selection information / информация о выделении
   */
  protected getSelectionInfo(event: Event): MaskEventSelection {
    const target = event.target as HTMLInputElement
    const value = target.value

    return {
      target,
      start: Array.from(value.slice(0, target.selectionStart ?? 0)).length,
      end: Array.from(value.slice(0, target.selectionEnd ?? 0)).length,
      length: Array.from(value).length
    }
  }

  /**
   * Resets transient keyboard tracking flags.
   *
   * Сбрасывает временные флаги отслеживания клавиатурного ввода.
   */
  protected resetKeyState(): void {
    this.isKeydown = false
    this.skipChange = false
    this.unidentified = undefined
  }

  /**
   * Checks element for autofill and applies value if detected.
   *
   * Проверяет элемент на наличие автозаполнения и применяет значение при обнаружении.
   * @param event invoked event / вызываемое событие
   */
  protected checkAutofill(event: Event): void {
    if (this.isBlocked(event)) {
      return
    }

    const target = event.target as HTMLInputElement
    const expectedValue = this.control().basic.value

    if (
      target
      && target.value
      && target.value !== expectedValue
      && (
        isAutofillElement(target)
        || !this.characterLength().is()
        || target.value !== this.valueBasic().item.value
      )
    ) {
      this.data().reset(target.value)
      this.makeChange(event)
    }
  }

  /**
   * Preparing to send an event.
   *
   * Подготовка для отправки события.
   * @param event invoked event / вызываемое событие
   */
  protected makeChange(event: Event): void {
    this.change = true

    this.emit().set('input', event)

    if (this.buffer().is()) {
      return
    }

    this.emit().go()
    this.emit().resetType()
  }

  /**
   * Changes cursor position if alignment is right.
   *
   * Изменяет позицию курсора, если выравнивание справа.
   * @param event invoked event / вызываемое событие
   */
  protected makeToEnd(event: Event): void {
    if (this.right().isRight()) {
      const length = this.valueBasic().getLength()
      const { target, start, end } = this.getSelectionInfo(event)

      if (start > length || end > length) {
        const offset = this.valueBasic().getSelectionOffset(length, target.value)

        if (start > length) {
          target.selectionStart = offset
        }

        if (end > length) {
          target.selectionEnd = offset
        }
      }
    }
  }

  /**
   * Check selection from the start (before special chars).
   *
   * Проверка выделения спереди (перед спецсимволами).
   * @param event invoked event / вызываемое событие
   */
  protected makeToStart(event: Event): void {
    const selection = this.selection().getFirst()
    const { target, start } = this.getSelectionInfo(event)

    if (start < selection) {
      const offset = this.valueBasic().getSelectionOffset(selection, target.value)

      target.selectionStart = offset
      target.selectionEnd = offset
    }
  }

  /**
   * Removes selected slice, writes it to clipboard, and triggers mask change.
   *
   * Удаляет выделенный фрагмент, копирует его в буфер обмена и инициирует изменение маски.
   * @param event invoked event / вызываемое событие
   * @param info selection data / данные выделения
   */
  protected performCut(event: Event, info: MaskEventSelection): void {
    const { start, end } = info

    this.data().pop(start, end)
    writeClipboardData(
      Array.from((event.target as HTMLInputElement).value).slice(start, end).join('')
    ).catch((error) => {
      ErrorCenter.on({
        group: 'clipboard',
        code: 'error',
        details: error
      })
    })

    this.makeChange(event)
  }
}
