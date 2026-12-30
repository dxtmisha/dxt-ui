import { ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isFilled
} from '@dxtmisha/functional'

import type { ModelInclude } from '../../classes/ModelInclude'
import type { ChatComposerEditor } from './ChatComposerEditor'
import type { ChatComposerSegment } from './basicTypes'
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
   * @param editor inline editor controller getter / геттер контроллера строчного редактора
   * @param model model synchronizer getter / геттер синхронизации модели
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatComposerProps>,
    protected readonly editor: () => ChatComposerEditor | undefined,
    protected readonly model: () => ModelInclude<string>,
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
   * Returns ordered segments of text and inline quotes.
   *
   * Возвращает упорядоченные сегменты текста и строчных цитат.
   * @returns ordered segments / упорядоченные сегменты
   */
  getSegments(): ChatComposerSegment[] {
    const editor = this.editor()

    if (editor) {
      return editor.getSegments()
    }

    const segments: ChatComposerSegment[] = []

    for (const quote of this.props.quotes ?? []) {
      segments.push({ type: 'quote', quote })
    }

    const currentText = this.getValue()

    if (currentText.length > 0) {
      segments.push({ type: 'text', text: currentText })
    }

    return segments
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
   * Updates the text value and emits model update events via ModelInclude.
   *
   * Обновляет текстовое значение и отправляет события обновления модели через ModelInclude.
   * @param nextValue next text / новый текст
   */
  setValue(nextValue: string): void {
    this.value.value = nextValue
    this.model().emit(nextValue)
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
    const segments = this.getSegments()
    const orderedQuotes = segments
      .filter((segment): segment is Extract<ChatComposerSegment, { type: 'quote' }> => segment.type === 'quote')
      .map(segment => segment.quote)
    const quotes = orderedQuotes.length > 0 ? orderedQuotes : [...(this.props.quotes ?? [])]
    const attachments = [...(this.props.attachments ?? [])]

    this.emits?.('submit', {
      text,
      quotes,
      attachments,
      segments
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
