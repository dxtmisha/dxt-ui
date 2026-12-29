import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isFilled
} from '@dxtmisha/functional'

import type { ChatComposerProps } from './props'
import type { ChatComposerEmits } from './types'

/**
 * Value and submission state manager for ChatComposer.
 *
 * Менеджер текстового значения и состояния отправки для ChatComposer.
 */
export class ChatComposerValue extends DesignLifecycleAbstract {
  /** Internal reactive text value / Внутреннее реактивное текстовое значение */
  readonly value = ref<string>('')

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatComposerProps>,
    protected readonly emits?: ConstrEmit<ChatComposerEmits>
  ) {
    super()
    this.syncFromProps()
  }

  /**
   * Checks whether any attachment is currently uploading.
   *
   * Проверяет, загружается ли в данный момент какое-либо вложение.
   * @returns true if uploading / true, если идёт загрузка
   */
  isUploading(): boolean {
    return (this.props.attachments ?? []).some(item => item.status === 'uploading')
  }

  /**
   * Returns current text value, preferring controlled modelValue when passed.
   *
   * Возвращает текущее текстовое значение с приоритетом управляемого modelValue.
   * @returns current string / текущая строка
   */
  getValue(): string {
    if (this.props.modelValue !== undefined) {
      return this.props.modelValue
    }

    return this.value.value
  }

  /**
   * Updates the text value and emits update:modelValue.
   *
   * Обновляет текстовое значение и отправляет событие update:modelValue.
   * @param nextValue next text / новый текст
   */
  setValue(nextValue: string): void {
    this.value.value = nextValue
    this.emits?.('update:modelValue', nextValue)
  }

  /**
   * Checks whether the composer currently has valid content to submit.
   *
   * Проверяет, есть ли у композера валидное содержимое для отправки.
   * @returns true if submit is allowed / true, если отправка разрешена
   */
  canSubmit(): boolean {
    if (this.props.disabled || this.props.readonly || this.props.streaming || this.isUploading()) {
      return false
    }

    const currentText = this.getValue().trim()

    if (isFilled(currentText)) {
      return true
    }

    const attachments = this.props.attachments ?? []

    return Boolean(this.props.allowEmptyWithAttachments !== false && attachments.length > 0)
  }

  /**
   * Clears current text input.
   *
   * Очищает текущий текст ввода.
   */
  readonly clear = (): void => {
    this.setValue('')
  }

  /**
   * Handles native textarea input event.
   *
   * Обрабатывает нативное событие input элемента textarea.
   * @param event input event / событие ввода
   */
  readonly onInput = (event: Event): void => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    const target = event.target as HTMLTextAreaElement | null
    const nextValue = target?.value ?? ''

    this.setValue(nextValue)
    this.emits?.('input', nextValue, event)
  }

  /**
   * Synchronizes external modelValue/value updates after mount.
   *
   * Синхронизирует внешние обновления modelValue/value после монтирования.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [this.props.modelValue, this.props.value],
        () => {
          this.syncFromProps()
        }
      )
    )
  }

  /**
   * Emits stop event directly.
   *
   * Напрямую отправляет событие остановки генерации.
   */
  readonly stop = (): void => {
    if (!this.props.disabled) {
      this.emits?.('stop')
    }
  }

  /**
   * Submits the composed message payload or stops active generation when streaming.
   *
   * Отправляет сформированное сообщение или останавливает активную генерацию в режиме streaming.
   */
  readonly submit = (): void => {
    if (this.props.streaming) {
      if (!this.props.disabled) {
        this.emits?.('stop')
      }

      return
    }

    if (!this.canSubmit()) {
      return
    }

    const text = this.getValue().trim()
    const quotes = [...(this.props.quotes ?? [])]
    const attachments = [...(this.props.attachments ?? [])]

    this.emits?.('submit', {
      text,
      quotes,
      attachments
    })

    if (this.props.clearOnSubmit !== false) {
      this.clear()
    }
  }

  /**
   * Copies incoming prop text into internal ref.
   *
   * Копирует входной текст из props во внутренний ref.
   */
  protected syncFromProps(): void {
    const incoming = this.props.modelValue !== undefined
      ? this.props.modelValue
      : this.props.value

    if (incoming !== undefined) {
      this.value.value = incoming
    }
  }
}
