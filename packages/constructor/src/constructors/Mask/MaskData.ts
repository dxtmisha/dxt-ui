// ai-none

import { type Ref } from 'vue'
import { DesignLifecycleAbstract, isFilled, toArray } from '@dxtmisha/functional'

import type { MaskBuffer } from './MaskBuffer'
import type { MaskCharacter } from './MaskCharacter'
import type { MaskDate } from './MaskDate'
import type { MaskEmit } from './MaskEmit'
import type { MaskFocus } from './MaskFocus'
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
  /** Pending animation frame ID for selection restoration / Идентификатор ожидающего кадра анимации для восстановления курсора */
  protected animationFrame?: number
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
    chars: string | string[],
    focus = true
  ): boolean {
    let update = false

    this.selection().setByMask(selection, focus)
    this.rubberTransition().reset()

    toArray(chars).forEach((char) => {
      const groupName = this.character().getFocus()
      const immediate = this.character().getImmediate()

      this.selection().setShift(
        this.rubber().update(this.value().info.value, immediate, char)
      )

      if (this.rubberTransition().is()) {
        this.selection().setByMask(
          this.mask().getByChar(
            this.rubberTransition().item.value,
            this.selection().getImmediate()
          ) + 1,
          focus
        )
      }

      if (this.match().is(char, groupName)) {
        this.character().shift()

        if (
          this.character().getFocus() && (
            this.mask().maxLength.value > this.valueBasic().getLength()
            || this.character().isCharDelete()
          )
        ) {
          this.character().add(char)
          update = true
        }
      }
    })

    this.goSelection()
    return update
  }

  /**
   * Removes (deletes) selected input characters
   *
   * Удаляет выделенные символы ввода
   * @param start start selection index/ индекс начала выделения
   * @param end end selection index/ индекс конца выделения
   * @param focus is element focused/ элемент в фокусе ли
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
      let quantity = this.mask().getQuantity(start, end)

      if (focus) {
        this.selection().setByMask(end)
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
   * Resets all values or applies provided value
   *
   * Сбрасывает все значения или применяет переданное
   * @param value new raw value to apply/ новое значение для применения
   */
  reset(value = ''): this {
    this.character().reset()
    this.rubber().reset()

    if (isFilled(value, true)) {
      const chars = this.type().isDate() ? this.date().getValue(value) : value
      this.add(0, this.extra(chars.split('')))
    }

    return this
  }

  /**
   * Removes redundant characters for paste operation
   *
   * Удаляет лишние символы при вставке
   * @param chars characters to insert/ вставляемые символы
   */
  extra(chars: string[]): string[] {
    if (this.character().is()) {
      return chars
    }

    const list = this.mask().item.value
    const data: string[] = [...chars]

    let match = this.match().get(this.mask().info.value?.[0]?.char)
    let key = 0

    if (match) {
      for (const maskChar of list) {
        if (maskChar) {
          if (this.special().isSpecial(maskChar)) {
            for (let indexChar = key; indexChar < data.length; indexChar++) {
              key++

              if (data?.[indexChar]?.match(match)) {
                break
              }
            }

            match = this.match().get(maskChar)
          } else if (maskChar.match(match)) {
            let exit = false

            for (let indexChar = key; indexChar < data.length; indexChar++) {
              const dataChar = data[indexChar]

              key++

              if (dataChar?.match(match)) {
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
    }

    return data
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

      if (this.animationFrame !== undefined) {
        cancelAnimationFrame(this.animationFrame)
      }

      this.animationFrame = requestAnimationFrame(() => {
        const shouldUpdateBuffer = this.pendingUpdateBuffer
        this.animationFrame = undefined
        this.pendingUpdateBuffer = false

        if (
          this.element.value && (
            !shouldUpdateBuffer
            || !this.goBuffer()
          )
        ) {
          const length = this.valueBasic().getLength()
          const shift = this.selection().getShift()
          const newSelection = length < shift ? length : shift

          this.element.value.selectionEnd = newSelection
          this.element.value.selectionStart = newSelection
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
    if (this.animationFrame !== undefined) {
      cancelAnimationFrame(this.animationFrame)
      this.animationFrame = undefined
    }
    this.pendingUpdateBuffer = false
  }

  /**
   * Processes buffered data if present and emits events
   *
   * Обрабатывает данные из буфера (если есть) и вызывает события
   * @returns was buffer consumed/ был ли использован буфер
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
