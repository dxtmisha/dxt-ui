// ai-none

import { type Ref } from 'vue'
import { DesignLifecycleAbstract, isString } from '@dxtmisha/functional'

import type { MaskBuffer } from './MaskBuffer'
import type { MaskCharacter } from './MaskCharacter'
import type { MaskDate } from './MaskDate'
import type { MaskEmit } from './MaskEmit'
import type { MaskFocus } from './MaskFocus'
import type { MaskFormat } from './MaskFormat'
import type { MaskItem } from './MaskItem'
import type { MaskMatch } from './MaskMatch'
import type { MaskRubber } from './MaskRubber'
import type { MaskRubberTransition } from './MaskRubberTransition'
import type { MaskSelection } from './MaskSelection'
import type { MaskSpecial } from './MaskSpecial'
import type { MaskType } from './MaskType'
import type { MaskValue } from './MaskValue'
import type { MaskValueBasic } from './MaskValueBasic'

import type { MaskElementInput } from './basicTypes'

/**
 * Class for working with input behavior (data entering flow)
 *
 * Класс для работы с поведением при вводе данных
 */
export class MaskData extends DesignLifecycleAbstract {
  /** Accumulated flag indicating whether buffered characters must be processed on next frame / Накопленный флаг необходимости обработки буфера на следующем кадре */
  protected pendingUpdateBuffer: boolean = false

  /**
   * Constructor
   *
   * Конструктор
   * @param element input element ref / ссылка на элемент ввода
   * @param buffer object for managing cached input data / объект управления кешированными вводимыми данными
   * @param character object for managing entered characters / объект для управления введёнными символами
   * @param date object for working with date types / объект для работы с типом даты
   * @param emit object for handling callback events / объект для работы с событиями
   * @param focus object for handling input field focus / объект для работы с фокусом поля ввода
   * @param format object for managing numeric mask types / объект для управления числовыми типами масок
   * @param mask object for managing masks / объект управления маской
   * @param match object for managing the input character match logic / объект для управления совпадением символов ввода
   * @param rubber object for working with rubber types / объект для работы с резиновыми типами
   * @param rubberTransition object for managing the transition character / объект для управления символом перехода
   * @param selection object for managing caret position / объект для управления положением курсора
   * @param special object for working with special characters / объект для работы со специальными символами
   * @param type object for working with the mask type / объект для работы с типом маски
   * @param value object for working with transformed value / объект для работы с преобразованным значением
   * @param valueBasic object for working with base values / объект для работы с базовыми значениями
   */
  constructor(
    protected readonly element: Ref<MaskElementInput>,
    protected readonly buffer: () => MaskBuffer,
    protected readonly character: () => MaskCharacter,
    protected readonly date: () => MaskDate,
    protected readonly emit: () => MaskEmit,
    protected readonly focus: () => MaskFocus,
    protected readonly format: () => MaskFormat,
    protected readonly mask: () => MaskItem,
    protected readonly match: () => MaskMatch,
    protected readonly rubber: () => MaskRubber,
    protected readonly rubberTransition: () => MaskRubberTransition,
    protected readonly selection: () => MaskSelection,
    protected readonly special: () => MaskSpecial,
    protected readonly type: () => MaskType,
    protected readonly value: () => MaskValue,
    protected readonly valueBasic: () => MaskValueBasic
  ) {
    super()
  }

  /**
   * Adds new characters entered by user
   *
   * Добавляет новые символы, вводимые пользователем
   * @param selection selected key index / индекс выделенного ключа
   * @param chars list of characters (string or array) / список вводимых символов
   * @param focus is element focused / элемент в фокусе ли
   * @returns was value updated / было ли обновлено значение
   */
  add(
    selection: number,
    chars: string | readonly string[],
    focus = true
  ): boolean {
    let update = false

    this.selection().setByMask(selection, focus)
    this.rubberTransition().reset()

    const list = isString(chars) ? Array.from(chars) : chars

    list.forEach((char) => {
      if (
        this.type().isCurrencyOrNumber()
        && (char === '-' || char === '\u2212')
      ) {
        this.format().toggleNegative()
        update = true
        return
      }

      const immediate = this.character().getImmediate()
      const previousTransition = this.rubberTransition().item.value

      this.selection().setShift(
        this.rubber().update(this.value().info.value, immediate, char)
      )

      if (
        this.rubberTransition().is()
        && this.rubberTransition().item.value !== previousTransition
      ) {
        const transitionGroup = this.rubberTransition().item.value
        const nextPosition = this.mask().getByChar(
          transitionGroup,
          this.selection().getImmediate()
        ) + 1

        if (
          this.type().isCurrencyOrNumber()
          && transitionGroup === 'n'
          && !this.value().info.value.n?.chars.length
          && this.selection().getNextKey(nextPosition) !== undefined
        ) {
          this.selection().set(0)
          this.character().add('0')
          update = true
        }

        this.selection().setByMask(nextPosition, focus)
      }

      const groupName = this.character().getFocus()

      if (this.match().is(char, groupName)) {
        this.character().shift()

        if (
          this.character().getFocus() && (
            this.mask().maxLength.value > this.valueBasic().getLength()
            || this.character().isCharDelete()
          )
        ) {
          this.character().add(char)
          this.rubberTransition().reset()
          update = true
        }
      }
    })

    this.goSelection()
    return update
  }

  /**
   * Resets all values or applies provided value
   *
   * Сбрасывает все значения или применяет переданное
   * @param value new raw value to apply / новое значение для применения
   * @returns current instance / текущий экземпляр
   */
  reset(value = ''): this {
    this.stopAnimationFrame()
    this.pendingUpdateBuffer = false
    this.buffer().reset()
    this.character().reset()
    this.rubber().reset()
    this.rubberTransition().reset()
    this.format().resetNegative()

    if (value !== '') {
      if (this.type().isCurrencyOrNumber()) {
        const trimmed = value.trimStart()

        if (trimmed.startsWith('-') || trimmed.startsWith('\u2212')) {
          this.format().setNegative(true)
          this.add(0, this.extra(Array.from(trimmed.slice(1))))
          return this
        }
      }

      const chars = this.type().isDate() ? this.date().getValue(value) : value
      this.add(0, this.extra(Array.from(chars)))
    }

    return this
  }

  /**
   * Removes redundant characters for paste operation
   *
   * Удаляет лишние символы при вставке
   * @param chars characters to insert / вставляемые символы
   * @returns filtered characters / отфильтрованные символы
   */
  extra(chars: readonly string[]): string[] {
    if (this.character().is()) {
      return [...chars]
    }

    const list = this.mask().item.value
    const data: string[] = [...chars]

    let matchGroup = this.mask().info.value[0]?.char
    let key = 0

    for (const maskChar of list) {
      if (maskChar) {
        if (this.special().isSpecial(maskChar)) {
          for (let indexChar = key; indexChar < data.length; indexChar++) {
            const dataChar = data[indexChar]
            key++

            if (dataChar !== undefined && this.match().is(dataChar, matchGroup)) {
              break
            }
          }

          matchGroup = maskChar
        } else if (this.match().is(maskChar, matchGroup)) {
          let exit = false

          for (let indexChar = key; indexChar < data.length; indexChar++) {
            const dataChar = data[indexChar]
            key++

            if (dataChar !== undefined && this.match().is(dataChar, matchGroup)) {
              if (maskChar === dataChar) {
                data.splice(indexChar, 1)
                key--
              } else {
                exit = true
              }

              break
            }
          }

          if (exit) {
            break
          }
        }
      }
    }

    return data
  }

  /**
   * Flushes any queued buffered characters immediately and cancels pending selection frame.
   *
   * Немедленно применяет накопленные символы из буфера и отменяет ожидающий кадр восстановления курсора.
   * @returns true if buffered characters were applied / true, если символы из буфера были применены
   */
  flushBuffer(): boolean {
    this.stopAnimationFrame()
    this.pendingUpdateBuffer = false

    if (this.buffer().is()) {
      const chars = this.buffer().get()
      this.buffer().reset()
      this.add(this.selection().getShift(), chars)
      this.stopAnimationFrame()
      this.pendingUpdateBuffer = false
      this.emit().go()
      return true
    }

    this.buffer().reset()
    return false
  }

  /**
   * Restores caret (selection) position
   *
   * Восстанавливает позицию курсора (выделения)
   * @param updateBuffer update from buffer first / сначала обновить из буфера
   * @returns current instance / текущий экземпляр
   */
  goSelection(updateBuffer = true): this {
    if (
      this.focus().is()
      && typeof requestAnimationFrame !== 'undefined'
    ) {
      this.pendingUpdateBuffer = this.pendingUpdateBuffer || updateBuffer

      this.startAnimationFrame(() => {
        const shouldUpdateBuffer = this.pendingUpdateBuffer
        this.pendingUpdateBuffer = false

        if (
          this.element.value && (
            !shouldUpdateBuffer
            || !this.goBuffer()
          )
        ) {
          this.syncSelection()
        }
      })
    }

    return this
  }

  /**
   * Cancels pending selection restoration frame on unmount.
   *
   * Отменяет ожидающий кадр восстановления курсора при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopAnimationFrame()
    this.pendingUpdateBuffer = false
  }

  /**
   * Removes (deletes) selected input characters
   *
   * Удаляет выделенные символы ввода
   * @param start start selection index / индекс начала выделения
   * @param end end selection index / индекс конца выделения
   * @param focus is element focused / элемент в фокусе ли
   * @returns current instance / текущий экземпляр
   */
  pop(
    start: number,
    end: number = start,
    focus = true
  ): this {
    if (
      start >= 0
      && end <= this.mask().maxLength.value
    ) {
      const isNegative = this.type().isCurrencyOrNumber() && this.format().isNegative()

      if (
        isNegative
        && start === end
        && start > 0
        && start <= this.selection().getFirst()
      ) {
        this.format().resetNegative()
        this.goSelection()
        return this
      }

      let quantity = this.mask().getQuantity(start, end)

      if (focus) {
        this.selection().setByMask(end)
      }

      if (
        isNegative
        && start < end
        && this.mask().item.value
          .slice(start, end)
          .some(char => char === '-' || char === '\u2212')
      ) {
        this.format().resetNegative()
      }

      while (quantity--) {
        this.rubberTransition().reset()

        this.character().pop()
        this.character().shift(0)

        this.selection().setShift(
          this.rubber().pop(this.character().getFocus())
        )
      }

      this.goSelection()
    }

    return this
  }

  /**
   * Synchronizes the native input caret position immediately after reset or clear.
   *
   * Синхронизирует нативную позицию курсора непосредственно после сброса или очистки.
   * @param force applies selection even before async focus propagation / применяет выделение даже до распространения события фокуса
   * @returns current instance / текущий экземпляр
   */
  syncSelection(force: boolean = false): this {
    if (
      this.element.value
      && (force || this.focus().is())
    ) {
      const length = this.valueBasic().getLength()
      const shift = this.selection().getShift()
      const selection = length < shift ? length : shift
      const newSelection = this.valueBasic().getSelectionOffset(selection, this.element.value.value)

      this.element.value.selectionEnd = newSelection
      this.element.value.selectionStart = newSelection
    }

    return this
  }

  /**
   * Processes buffered data if present and emits events
   *
   * Обрабатывает данные из буфера (если есть) и вызывает события
   * @returns was buffer consumed / был ли использован буфер
   */
  protected goBuffer(): boolean {
    if (this.buffer().is()) {
      this.add(this.selection().getShift(), this.buffer().get())
      this.buffer().resetChars()

      return true
    }

    this.buffer().reset()
    this.emit().go()

    return false
  }
}
