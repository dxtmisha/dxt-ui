import { ref, shallowRef, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isDomRuntime
} from '@dxtmisha/functional'

import type { ChatQuoteItem } from '../ChatQuote'
import type { ChatComposerFiles } from './ChatComposerFiles'
import type { ChatComposerValue } from './ChatComposerValue'
import type { ChatComposerSegment } from './basicTypes'
import type { ChatComposerProps } from './props'
import type { ChatComposerEmits } from './types'

/** Internal entry tracking a mounted inline quote host element and its character offset / Внутренняя запись узла строчной цитаты и её смещения в тексте */
interface ChatComposerTokenEntry {
  /** Non-editable host span mounted inside the contenteditable root / Нередактируемый span-хост внутри contenteditable */
  host: HTMLSpanElement
  /** Character offset in the plain-text representation / Символьное смещение в текстовом представлении */
  offset: number
  /** Current quote item reference / Текущий объект цитаты */
  quote: ChatQuoteItem
}

/** Parsed snapshot read from the contenteditable DOM / Разобранный снимок содержимого contenteditable DOM */
interface ChatComposerDomSnapshot {
  /** Plain text concatenated across all text nodes and line breaks / Суммарный обычный текст без токенов */
  text: string
  /** Ordered sequence of text and quote segments / Упорядоченный список текстовых сегментов и цитат */
  segments: ChatComposerSegment[]
  /** Set of quote keys still present in DOM / Набор ключей цитат, присутствующих в DOM */
  presentKeys: Set<string>
  /** Character offset for each quote key / Символьное смещение каждого ключа цитаты */
  offsets: Map<string, number>
}

/**
 * Built-in zero-dependency contenteditable inline-token editor for ChatComposer.
 * Allows typing text to the left, right, and between atomic inline quote/mention chips
 * while keeping v-model as clean text and exposing ordered segments.
 *
 * Встроенный contenteditable-редактор строчных токенов без внешних зависимостей для ChatComposer.
 * Позволяет вводить текст слева, справа и между атомарными чипами цитат/упоминаний,
 * сохраняя чистую строку в v-model и отдавая упорядоченные сегменты.
 */
export class ChatComposerEditor extends DesignLifecycleAbstract {
  /**
   * Resolves a deterministic key for a quote item.
   *
   * Возвращает детерминированный ключ для элемента цитаты.
   * @param quote quote item / объект цитаты
   * @param index quote index / индекс цитаты
   * @returns stable key / стабильный ключ
   */
  static getQuoteKey(quote: ChatQuoteItem, index: number): string {
    return quote.id ?? `${quote.messageId ?? 'quote'}-${index}`
  }

  /** Reference to the live contenteditable div / Ссылка на редактируемый div */
  readonly editorElement = ref<HTMLDivElement | undefined>(undefined)

  /** Whether the editor has neither text nor inline tokens / Пуст ли редактор (нет ни текста, ни чипов) */
  readonly isEmpty = ref<boolean>(true)

  /** Reactive map of quote keys to their mounted span host elements for Vue Teleport / Реактивная карта ключей цитат в span-хосты для Vue Teleport */
  readonly tokenHosts = shallowRef<Record<string, HTMLSpanElement>>({})

  /** Whether the user has focused or edited the surface yet / Взаимодействовал ли пользователь с редактором */
  protected hasUserInteracted: boolean = false

  /** Whether an IME composition session (e.g. Vietnamese Telex/VNI, CJK) is active / Активна ли IME-композиция ввода */
  protected isComposing: boolean = false

  /** Last known caret offset in plain-text coordinates / Последнее известное смещение каретки в тексте */
  protected lastCaretOffset: number = 0

  /** Last plain-text string synchronized between DOM and value controller / Последний текст, синхронизированный между DOM и значением */
  protected lastSyncedText: string = ''

  /** Deferred external sync flag while IME composition is in progress / Отложенная синхронизация после завершения IME-композиции */
  protected pendingExternalSync: boolean = false

  /** Active mounted token host entries keyed by stable quote key / Активные смонтированные хосты токенов по стабильному ключу */
  protected readonly tokenEntries = new Map<string, ChatComposerTokenEntry>()

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param files file attachment controller getter / геттер контроллера файлов
   * @param value value controller getter / геттер контроллера значения
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatComposerProps>,
    protected readonly files: () => ChatComposerFiles,
    protected readonly value: () => ChatComposerValue,
    protected readonly emits?: ConstrEmit<ChatComposerEmits>
  ) {
    super()
  }

  /**
   * Returns ordered segments of plain text and inline quotes from the current DOM or state.
   *
   * Возвращает упорядоченные сегменты текста и строчных цитат из текущего DOM или состояния.
   * @returns ordered segments / упорядоченные сегменты
   */
  getSegments(): ChatComposerSegment[] {
    const editor = this.editorElement.value

    if (editor && isDomRuntime()) {
      return this.readDomSnapshot(editor).segments
    }

    const segments: ChatComposerSegment[] = []

    for (const quote of this.props.quotes ?? []) {
      segments.push({ type: 'quote', quote })
    }

    const currentText = this.value().getValue()

    if (currentText.length > 0) {
      segments.push({ type: 'text', text: currentText })
    }

    return segments
  }

  /**
   * Removes focus from the contenteditable surface.
   *
   * Снимает фокус с редактируемой области.
   */
  readonly blur = (): void => {
    this.editorElement.value?.blur()
  }

  /**
   * Moves focus into the contenteditable surface and places the caret at the end when not already inside.
   *
   * Переводит фокус в редактируемую область и ставит каретку в конец, если выделение не внутри неё.
   */
  readonly focus = (): void => {
    const editor = this.editorElement.value

    if (!editor || !isDomRuntime()) {
      return
    }

    editor.focus()

    const selection = window.getSelection()

    if (
      !selection
      || selection.rangeCount === 0
      || !editor.contains(selection.anchorNode)
    ) {
      this.placeCaretAtEnd(editor)
    }

    this.hasUserInteracted = true
    this.updateCaretOffset()
  }

  /**
   * Handles blur events on the contenteditable root.
   *
   * Обрабатывает потерю фокуса редактируемой областью.
   * @param event focus event / событие фокуса
   */
  readonly onBlur = (event: FocusEvent): void => {
    this.updateCaretOffset()
    this.emits?.('blur', event)
  }

  /**
   * Handles IME composition end and flushes DOM state cleanly.
   *
   * Обрабатывает завершение IME-композиции и синхронизирует состояние DOM.
   * @param event composition event / событие композиции
   */
  readonly onCompositionEnd = (event: CompositionEvent): void => {
    this.isComposing = false
    this.syncFromDom(event)

    if (this.pendingExternalSync) {
      this.pendingExternalSync = false
      this.reconcileExternalState()
    }
  }

  /**
   * Marks an IME composition session active so DOM updates do not disrupt input.
   *
   * Помечает начало IME-композиции, чтобы не сбивать ввод.
   */
  readonly onCompositionStart = (): void => {
    this.isComposing = true
    this.hasUserInteracted = true
  }

  /**
   * Handles focus events on the contenteditable root.
   *
   * Обрабатывает получение фокуса редактируемой областью.
   * @param event focus event / событие фокуса
   */
  readonly onFocus = (event: FocusEvent): void => {
    this.hasUserInteracted = true
    this.updateCaretOffset()
    this.emits?.('focus', event)
  }

  /**
   * Synchronizes user edits from the contenteditable surface to the value model and emits removal events for deleted chips.
   *
   * Синхронизирует изменения пользователя из contenteditable в модель значения и отправляет события удаления стёртых чипов.
   * @param event input event / событие ввода
   */
  readonly onInput = (event: Event): void => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.hasUserInteracted = true

    if (this.isComposing) {
      const editor = this.editorElement.value

      if (editor) {
        const snapshot = this.readDomSnapshot(editor)
        this.isEmpty.value = snapshot.text.length === 0 && snapshot.presentKeys.size === 0
      }

      return
    }

    this.syncFromDom(event)
  }

  /**
   * Handles keyboard shortcuts (Enter, Shift+Enter, Backspace/Delete next to chips, ArrowLeft/ArrowRight across chips).
   *
   * Обрабатывает клавиши (Enter, Shift+Enter, Backspace/Delete рядом с чипами, ArrowLeft/ArrowRight через чипы).
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (this.props.disabled || this.props.readonly || event.isComposing || this.isComposing) {
      return
    }

    if (
      event.key === 'Enter'
      && !event.altKey
      && !event.ctrlKey
      && !event.metaKey
    ) {
      event.preventDefault()

      if (!event.shiftKey && this.props.submitOnEnter !== false) {
        if (!this.props.streaming) {
          this.value().submit()
        }

        return
      }

      this.insertPlainText('\n', event)
      return
    }

    if (
      (event.key === 'Backspace' || event.key === 'Delete')
      && !event.repeat
      && !event.altKey
      && !event.ctrlKey
      && !event.metaKey
    ) {
      const direction = event.key === 'Backspace' ? 'backward' : 'forward'
      const adjacentToken = this.getAdjacentToken(direction)

      if (adjacentToken) {
        event.preventDefault()

        if (this.props.removeQuoteOnBackspace !== false) {
          this.removeTokenElement(adjacentToken)
        }
      }

      return
    }

    if (
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
      && !event.shiftKey
      && !event.altKey
      && !event.ctrlKey
      && !event.metaKey
    ) {
      const editor = this.editorElement.value

      if (!editor || !isDomRuntime()) {
        return
      }

      const isRtl = window.getComputedStyle(editor).direction === 'rtl'
      const direction = (event.key === 'ArrowLeft') !== isRtl ? 'backward' : 'forward'
      const adjacentToken = this.getAdjacentToken(direction)

      if (adjacentToken) {
        event.preventDefault()
        this.placeCaretRelativeToNode(adjacentToken, direction === 'backward' ? 'before' : 'after')
      }

      return
    }

    if (
      (event.key === 'Home' || event.key === 'End')
      && !event.shiftKey
      && !event.altKey
      && !event.ctrlKey
      && !event.metaKey
    ) {
      const editor = this.editorElement.value

      if (!editor || !isDomRuntime()) {
        return
      }

      const edge = event.key === 'Home' ? 'start' : 'end'
      const edgeToken = this.getEdgeToken(editor, edge)

      if (!edgeToken) {
        return
      }

      const fullText = this.readDomSnapshot(editor).text
      this.updateCaretOffset()

      if (edge === 'start' && !fullText.slice(0, this.lastCaretOffset).includes('\n')) {
        event.preventDefault()
        this.placeCaretRelativeToNode(edgeToken, 'before')
      } else if (edge === 'end' && !fullText.slice(this.lastCaretOffset).includes('\n')) {
        event.preventDefault()
        this.placeCaretRelativeToNode(edgeToken, 'after')
      }
    }
  }

  /**
   * Registers reactive watchers synchronizing external value and quotes props into the contenteditable DOM.
   *
   * Регистрирует наблюдатели для синхронизации внешних props value и quotes в DOM contenteditable.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.editorElement.value,
        (editor) => {
          if (editor) {
            this.reconcileExternalState(true)
          }
        },
        { immediate: true, flush: 'post' }
      ),
      watch(
        () => this.value().getValue(),
        (nextText) => {
          if (nextText === this.lastSyncedText) {
            return
          }

          if (this.isComposing) {
            this.pendingExternalSync = true
            return
          }

          this.reconcileExternalState()
        }
      ),
      watch(
        () => (this.props.quotes ?? []).map((quote, index) => `${ChatComposerEditor.getQuoteKey(quote, index)}:${quote.text}:${quote.icon ?? ''}:${quote.messageId ?? ''}`).join('|'),
        () => {
          if (this.isComposing) {
            this.pendingExternalSync = true
            return
          }

          this.reconcileExternalState()
        }
      )
    )
  }

  /**
   * Handles clipboard paste: delegates files to ChatComposerFiles and inserts plain text safely without HTML.
   *
   * Обрабатывает вставку из буфера: файлы передаёт в ChatComposerFiles, а текст вставляет как plain text без HTML.
   * @param event clipboard event / событие вставки
   */
  readonly onPaste = (event: ClipboardEvent): void => {
    if (this.props.disabled || this.props.readonly) {
      return
    }

    this.files().onPaste(event)

    if (event.defaultPrevented) {
      return
    }

    const clipboardText = event.clipboardData?.getData('text/plain')

    if (clipboardText !== undefined) {
      event.preventDefault()
      const normalized = clipboardText.replace(/\r\n?/g, '\n')

      if (normalized.length > 0) {
        this.insertPlainText(normalized, event)
      }
    }
  }

  /**
   * Tracks caret offset after pointer or keyboard selection updates.
   *
   * Обновляет сохранённое смещение каретки после изменений выделения мышью или клавиатурой.
   */
  readonly onSelectionUpdate = (): void => {
    this.updateCaretOffset()
  }

  /**
   * Clears mounted token host references on unmount.
   *
   * Очищает ссылки на хосты токенов при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.tokenEntries.clear()
    this.tokenHosts.value = {}
  }

  /**
   * Checks whether the editor already contains the exact sequence of text nodes, token hosts, and sentinel breaks.
   *
   * Проверяет, совпадает ли текущий DOM редактора с целевым набором узлов.
   * @param editor editor root element / корневой элемент редактора
   * @param desiredNodes desired flat child list / целевой плоский список дочерних узлов
   * @returns true if already identical / true, если DOM уже идентичен
   */
  protected isDomEquivalent(editor: HTMLDivElement, desiredNodes: readonly Node[]): boolean {
    if (editor.childNodes.length !== desiredNodes.length) {
      return false
    }

    for (let index = 0; index < desiredNodes.length; index++) {
      const current = editor.childNodes[index]
      const desired = desiredNodes[index]

      if (!current || !desired) {
        return false
      }

      if (desired.nodeType === Node.TEXT_NODE) {
        if (current.nodeType !== Node.TEXT_NODE || (current as Text).data !== (desired as Text).data) {
          return false
        }
      } else if (this.isSentinelBreak(desired)) {
        if (!this.isSentinelBreak(current)) {
          return false
        }
      } else if (current !== desired) {
        return false
      }
    }

    return true
  }

  /**
   * Checks whether a DOM node is the visual sentinel line break appended after a trailing newline.
   *
   * Проверяет, является ли DOM-узел служебным переносом строки в конце текста.
   * @param node candidate DOM node / проверяемый узел DOM
   * @returns true if sentinel br / true, если это служебный br
   */
  protected isSentinelBreak(node: Node | null | undefined): boolean {
    return Boolean(
      node
      && node.nodeType === Node.ELEMENT_NODE
      && (node as HTMLElement).tagName === 'BR'
      && (node as HTMLElement).getAttribute('data-chat-composer-br') === 'true'
    )
  }

  /**
   * Checks whether a DOM node is a non-editable inline quote token host.
   *
   * Проверяет, является ли DOM-узел хостом строчного токена цитаты.
   * @param node candidate DOM node / проверяемый узел DOM
   * @returns true if token host element / true, если это хост токена
   */
  protected isTokenElement(node: Node | null | undefined): boolean {
    return Boolean(
      node
      && node.nodeType === Node.ELEMENT_NODE
      && (node as HTMLElement).hasAttribute('data-chat-quote-token')
    )
  }

  /**
   * Finds a token element immediately adjacent to the current collapsed caret in the requested direction.
   *
   * Находит элемент токена непосредственно рядом со свёрнутой кареткой в заданном направлении.
   * @param direction search direction / направление поиска
   * @returns adjacent token element or undefined / соседний элемент токена или undefined
   */
  protected getAdjacentToken(direction: 'backward' | 'forward'): HTMLElement | undefined {
    const editor = this.editorElement.value

    if (!editor || !isDomRuntime()) {
      return undefined
    }

    const selection = window.getSelection()

    if (!selection || selection.rangeCount === 0 || !selection.isCollapsed) {
      return undefined
    }

    const range = selection.getRangeAt(0)

    if (!editor.contains(range.startContainer)) {
      return undefined
    }

    const container = range.startContainer
    const offset = range.startOffset

    if (container === editor) {
      let index = direction === 'backward' ? offset - 1 : offset
      const step = direction === 'backward' ? -1 : 1

      while (index >= 0 && index < editor.childNodes.length) {
        const candidate = editor.childNodes[index]

        if (candidate?.nodeType === Node.TEXT_NODE && (candidate.textContent ?? '').length === 0) {
          index += step
          continue
        }

        return this.isTokenElement(candidate) ? (candidate as HTMLElement) : undefined
      }

      return undefined
    }

    if (container.nodeType === Node.TEXT_NODE) {
      const textNode = container as Text

      if (direction === 'backward' && offset > 0) {
        return undefined
      }

      if (direction === 'forward' && offset < textNode.data.length) {
        return undefined
      }

      return this.findSiblingToken(textNode, editor, direction)
    }

    if (container.nodeType === Node.ELEMENT_NODE) {
      if (direction === 'backward' && offset > 0) {
        const child = container.childNodes[offset - 1]
        return this.isTokenElement(child) ? (child as HTMLElement) : undefined
      }

      if (direction === 'forward' && offset < container.childNodes.length) {
        const child = container.childNodes[offset]
        return this.isTokenElement(child) ? (child as HTMLElement) : undefined
      }

      return this.findSiblingToken(container, editor, direction)
    }

    return undefined
  }

  /**
   * Returns the first or last non-empty direct child of the editor when it is an inline quote token.
   *
   * Возвращает первый или последний непустой прямой дочерний узел редактора, если это строчный токен цитаты.
   * @param editor editor root element / корневой элемент редактора
   * @param edge boundary edge to inspect / проверяемый край
   * @returns edge token element or undefined / крайний элемент токена или undefined
   */
  protected getEdgeToken(editor: HTMLDivElement, edge: 'start' | 'end'): HTMLElement | undefined {
    let current = edge === 'start' ? editor.firstChild : editor.lastChild

    while (current) {
      if (this.isSentinelBreak(current)) {
        current = edge === 'start' ? current.nextSibling : current.previousSibling
        continue
      }

      if (current.nodeType === Node.TEXT_NODE && (current.textContent ?? '').length === 0) {
        current = edge === 'start' ? current.nextSibling : current.previousSibling
        continue
      }

      return this.isTokenElement(current) ? (current as HTMLElement) : undefined
    }

    return undefined
  }

  /**
   * Removes an inline token element cleanly via keyboard (Backspace/Delete), preserving caret position and emitting removeQuote.
   *
   * Аккуратно удаляет строчный токен с клавиатуры (Backspace/Delete), сохраняя позицию каретки и отправляя removeQuote.
   * @param tokenElement token host span to remove / удаляемый span-хост токена
   */
  protected removeTokenElement(tokenElement: HTMLElement): void {
    const editor = this.editorElement.value

    if (!editor) {
      return
    }

    const tokenKey = tokenElement.getAttribute('data-chat-quote-token') ?? ''
    const quotes = this.props.quotes ?? []
    const quoteIndex = quotes.findIndex((item, index) => ChatComposerEditor.getQuoteKey(item, index) === tokenKey)
    const quote = quoteIndex >= 0 ? quotes[quoteIndex] : this.tokenEntries.get(tokenKey)?.quote
    const previousSibling = tokenElement.previousSibling
    const nextSibling = tokenElement.nextSibling
    const tokenDomIndex = Array.prototype.indexOf.call(editor.childNodes, tokenElement)

    tokenElement.remove()
    this.tokenEntries.delete(tokenKey)
    this.syncTokenHostsRef()

    const selection = isDomRuntime() ? window.getSelection() : null

    if (selection) {
      const range = document.createRange()

      if (previousSibling?.nodeType === Node.TEXT_NODE && nextSibling?.nodeType === Node.TEXT_NODE) {
        const previousText = previousSibling as Text
        const nextText = nextSibling as Text
        const caretOffset = previousText.data.length
        previousText.appendData(nextText.data)
        nextText.remove()
        range.setStart(previousText, caretOffset)
      } else if (previousSibling?.nodeType === Node.TEXT_NODE) {
        const previousText = previousSibling as Text
        range.setStart(previousText, previousText.data.length)
      } else if (nextSibling?.nodeType === Node.TEXT_NODE) {
        range.setStart(nextSibling, 0)
      } else {
        range.setStart(editor, Math.max(0, Math.min(tokenDomIndex, editor.childNodes.length)))
      }

      range.collapse(true)
      selection.removeAllRanges()
      selection.addRange(range)
    }

    const snapshot = this.readDomSnapshot(editor)
    this.isEmpty.value = snapshot.text.length === 0 && snapshot.presentKeys.size === 0

    if (this.isEmpty.value) {
      editor.replaceChildren()
    } else {
      this.ensureSentinelBreak(editor, snapshot.text.endsWith('\n'))
    }

    this.updateCaretOffset()

    if (quote) {
      this.emits?.('removeQuote', quote, quoteIndex >= 0 ? quoteIndex : 0)
    }
  }

  /**
   * Measures and saves the current plain-text caret offset inside the editor.
   *
   * Измеряет и сохраняет текущее символьное смещение каретки внутри редактора.
   */
  protected updateCaretOffset(): void {
    const editor = this.editorElement.value

    if (!editor || !isDomRuntime()) {
      return
    }

    const selection = window.getSelection()

    if (!selection || selection.rangeCount === 0) {
      return
    }

    const range = selection.getRangeAt(0)

    if (!editor.contains(range.startContainer)) {
      return
    }

    const prefixRange = document.createRange()
    prefixRange.selectNodeContents(editor)
    prefixRange.setEnd(range.startContainer, range.startOffset)

    this.lastCaretOffset = this.countFragmentTextLength(prefixRange.cloneContents())
  }

  /**
   * Counts plain-text characters inside a DOM fragment while excluding inline quote tokens and sentinel breaks.
   *
   * Подсчитывает длину обычного текста во фрагменте DOM, исключая строчные токены цитат и служебные переносы.
   * @param root fragment or container node / узел фрагмента или контейнера
   * @returns plain-text character length / длина обычного текста
   */
  protected countFragmentTextLength(root: Node): number {
    let length = 0
    let endsWithNewline = false

    const countNode = (parent: Node): void => {
      for (const child of Array.from(parent.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE) {
          const data = (child as Text).data

          if (data.length > 0) {
            length += data.length
            endsWithNewline = data.endsWith('\n')
          }

          continue
        }

        if (child.nodeType !== Node.ELEMENT_NODE) {
          continue
        }

        const element = child as HTMLElement

        if (this.isTokenElement(element)) {
          continue
        }

        if (element.tagName === 'BR') {
          if (!this.isSentinelBreak(element)) {
            length += 1
            endsWithNewline = true
          }

          continue
        }

        if ((element.tagName === 'DIV' || element.tagName === 'P') && length > 0 && !endsWithNewline) {
          length += 1
          endsWithNewline = true
        }

        countNode(element)
      }
    }

    countNode(root)
    return length
  }

  /**
   * Ensures a trailing sentinel `<br>` exists when the editor text ends with a newline so empty trailing lines stay visible.
   *
   * Поддерживает служебный `<br>` в конце редактора, когда текст оканчивается переводом строки.
   * @param editor editor root element / корневой элемент редактора
   * @param endsWithNewline whether serialized text ends with `\n` / оканчивается ли текст на `\n`
   */
  protected ensureSentinelBreak(editor: HTMLDivElement, endsWithNewline: boolean): void {
    const sentinels = Array.from(editor.querySelectorAll('br[data-chat-composer-br="true"]'))

    for (const sentinel of sentinels) {
      if (!endsWithNewline || sentinel !== editor.lastChild) {
        sentinel.remove()
      }
    }

    if (endsWithNewline && !this.isSentinelBreak(editor.lastChild)) {
      const breakElement = document.createElement('br')
      breakElement.setAttribute('data-chat-composer-br', 'true')
      editor.appendChild(breakElement)
    }
  }

  /**
   * Walks up to a direct child of the editor and returns the nearest non-empty sibling if it is a token element.
   *
   * Поднимается до прямого потомка редактора и возвращает ближайший непустой соседний токен.
   * @param node starting node / исходный узел
   * @param editor editor root element / корневой элемент редактора
   * @param direction search direction / направление поиска
   * @returns sibling token element or undefined / соседний токен или undefined
   */
  protected findSiblingToken(
    node: Node,
    editor: HTMLDivElement,
    direction: 'backward' | 'forward'
  ): HTMLElement | undefined {
    let current: Node | null = node

    while (current && current.parentNode !== editor) {
      current = current.parentNode
    }

    if (!current) {
      return undefined
    }

    let sibling = direction === 'backward' ? current.previousSibling : current.nextSibling

    while (sibling) {
      if (sibling.nodeType === Node.TEXT_NODE && (sibling.textContent ?? '').length === 0) {
        sibling = direction === 'backward' ? sibling.previousSibling : sibling.nextSibling
        continue
      }

      return this.isTokenElement(sibling) ? (sibling as HTMLElement) : undefined
    }

    return undefined
  }

  /**
   * Inserts clean plain text at the current selection (enforcing maxlength) and synchronizes state.
   *
   * Вставляет обычный текст в текущее выделение (с учётом maxlength) и синхронизирует состояние.
   * @param text plain text to insert / вставляемый обычный текст
   * @param sourceEvent triggering DOM event / исходное событие DOM
   */
  protected insertPlainText(text: string, sourceEvent?: Event): void {
    const editor = this.editorElement.value

    if (!editor || !isDomRuntime()) {
      return
    }

    this.hasUserInteracted = true

    const selection = window.getSelection()

    if (!selection) {
      return
    }

    let range: Range

    if (selection.rangeCount > 0 && editor.contains(selection.getRangeAt(0).startContainer)) {
      range = selection.getRangeAt(0)
    } else {
      this.placeCaretAtEnd(editor)

      if (selection.rangeCount === 0) {
        return
      }

      range = selection.getRangeAt(0)
    }

    let textToInsert = text
    const maxlength = this.props.maxlength

    if (typeof maxlength === 'number' && Number.isFinite(maxlength) && maxlength >= 0) {
      const currentLength = this.readDomSnapshot(editor).text.length
      const selectedLength = range.collapsed ? 0 : this.countFragmentTextLength(range.cloneContents())
      const available = Math.max(0, Math.floor(maxlength) - (currentLength - selectedLength))

      if (available <= 0) {
        return
      }

      if (textToInsert.length > available) {
        textToInsert = textToInsert.slice(0, available)
      }
    }

    if (!range.collapsed) {
      range.deleteContents()
    }

    if (range.startContainer.nodeType === Node.TEXT_NODE) {
      const textNode = range.startContainer as Text
      const insertOffset = range.startOffset
      textNode.insertData(insertOffset, textToInsert)

      const nextRange = document.createRange()
      nextRange.setStart(textNode, insertOffset + textToInsert.length)
      nextRange.collapse(true)
      selection.removeAllRanges()
      selection.addRange(nextRange)
    } else {
      const textNode = document.createTextNode(textToInsert)
      range.insertNode(textNode)

      const nextRange = document.createRange()
      nextRange.setStart(textNode, textToInsert.length)
      nextRange.collapse(true)
      selection.removeAllRanges()
      selection.addRange(nextRange)
    }

    this.syncFromDom(sourceEvent ?? new Event('input'))
  }

  /**
   * Places the collapsed caret at the end of the editor surface (before any trailing sentinel break).
   *
   * Ставит каретку в конец редактируемой области (перед служебным переносом строки).
   * @param editor editor root element / корневой элемент редактора
   */
  protected placeCaretAtEnd(editor: HTMLDivElement): void {
    const selection = window.getSelection()

    if (!selection) {
      return
    }

    const range = document.createRange()
    const lastNode = editor.lastChild

    if (lastNode && this.isSentinelBreak(lastNode)) {
      const previous = lastNode.previousSibling

      if (previous?.nodeType === Node.TEXT_NODE) {
        range.setStart(previous, (previous as Text).data.length)
      } else {
        range.setStart(editor, Math.max(0, editor.childNodes.length - 1))
      }
    } else if (lastNode?.nodeType === Node.TEXT_NODE) {
      range.setStart(lastNode, (lastNode as Text).data.length)
    } else {
      range.setStart(editor, editor.childNodes.length)
    }

    range.collapse(true)
    selection.removeAllRanges()
    selection.addRange(range)
  }

  /**
   * Places the collapsed caret at a specific plain-text character offset inside the editor.
   *
   * Ставит каретку в заданное символьное смещение внутри редактора.
   * @param editor editor root element / корневой элемент редактора
   * @param targetOffset character offset / символьное смещение
   */
  protected placeCaretAtOffset(editor: HTMLDivElement, targetOffset: number): void {
    const selection = window.getSelection()

    if (!selection) {
      return
    }

    let traversed = 0
    const range = document.createRange()

    for (let index = 0; index < editor.childNodes.length; index++) {
      const child = editor.childNodes[index]

      if (!child || this.isSentinelBreak(child)) {
        continue
      }

      if (child.nodeType === Node.TEXT_NODE) {
        const textNode = child as Text
        const nextTraversed = traversed + textNode.data.length

        if (targetOffset <= nextTraversed) {
          range.setStart(textNode, Math.max(0, targetOffset - traversed))
          range.collapse(true)
          selection.removeAllRanges()
          selection.addRange(range)
          return
        }

        traversed = nextTraversed
      }
    }

    this.placeCaretAtEnd(editor)
  }

  /**
   * Places the collapsed caret directly before or after a direct child node of the editor.
   *
   * Ставит каретку непосредственно до или после прямого дочернего узла редактора.
   * @param node reference child node / опорный дочерний узел
   * @param position target side / целевая сторона
   */
  protected placeCaretRelativeToNode(node: Node, position: 'before' | 'after'): void {
    const editor = this.editorElement.value

    if (!editor || !isDomRuntime()) {
      return
    }

    const selection = window.getSelection()

    if (!selection) {
      return
    }

    const index = Array.prototype.indexOf.call(editor.childNodes, node)

    if (index < 0) {
      return
    }

    const range = document.createRange()

    if (position === 'before') {
      if (node.previousSibling?.nodeType === Node.TEXT_NODE) {
        const previousText = node.previousSibling as Text
        range.setStart(previousText, previousText.data.length)
      } else {
        range.setStart(editor, index)
      }
    } else if (node.nextSibling?.nodeType === Node.TEXT_NODE) {
      range.setStart(node.nextSibling, 0)
    } else {
      range.setStart(editor, index + 1)
    }

    range.collapse(true)
    selection.removeAllRanges()
    selection.addRange(range)
    this.updateCaretOffset()
  }

  /**
   * Serializes the contenteditable DOM into plain text, ordered segments, and token offsets.
   *
   * Сериализует DOM contenteditable в обычный текст, упорядоченные сегменты и смещения токенов.
   * @param editor editor root element / корневой элемент редактора
   * @returns parsed DOM snapshot / разобранный снимок DOM
   */
  protected readDomSnapshot(editor: HTMLDivElement): ChatComposerDomSnapshot {
    const segments: ChatComposerSegment[] = []
    const presentKeys = new Set<string>()
    const offsets = new Map<string, number>()
    const quotesByKey = new Map<string, ChatQuoteItem>()
    let text = ''

    for (const [index, quote] of (this.props.quotes ?? []).entries()) {
      quotesByKey.set(ChatComposerEditor.getQuoteKey(quote, index), quote)
    }

    const pushText = (chunk: string): void => {
      if (chunk.length === 0) {
        return
      }

      text += chunk
      const previous = segments[segments.length - 1]

      if (previous && previous.type === 'text') {
        previous.text += chunk
      } else {
        segments.push({ type: 'text', text: chunk })
      }
    }

    const walk = (parent: Node): void => {
      for (const child of Array.from(parent.childNodes)) {
        if (child.nodeType === Node.TEXT_NODE) {
          pushText((child as Text).data)
          continue
        }

        if (child.nodeType !== Node.ELEMENT_NODE) {
          continue
        }

        const element = child as HTMLElement

        if (this.isTokenElement(element)) {
          const key = element.getAttribute('data-chat-quote-token') ?? ''

          if (key) {
            presentKeys.add(key)
            offsets.set(key, text.length)
            const quote = quotesByKey.get(key) ?? this.tokenEntries.get(key)?.quote

            if (quote) {
              segments.push({ type: 'quote', quote })
            }
          }

          continue
        }

        if (element.tagName === 'BR') {
          if (!this.isSentinelBreak(element)) {
            pushText('\n')
          }

          continue
        }

        const isBlock = element.tagName === 'DIV' || element.tagName === 'P'

        if (isBlock && text.length > 0 && !text.endsWith('\n')) {
          pushText('\n')
        }

        walk(element)
      }
    }

    walk(editor)

    return {
      text,
      segments,
      presentKeys,
      offsets
    }
  }

  /**
   * Reconciles external props (`value` / `modelValue` and `quotes`) into the live contenteditable DOM
   * while reusing existing token host elements so Vue Teleport chips stay mounted smoothly.
   *
   * Синхронизирует внешние props (`value` / `modelValue` и `quotes`) в DOM contenteditable,
   * переиспользуя существующие хосты токенов для плавной работы Vue Teleport.
   * @param isInitialMount whether invoked right after editorElement mounted / вызвано ли сразу после монтирования editorElement
   */
  protected reconcileExternalState(isInitialMount: boolean = false): void {
    const editor = this.editorElement.value

    if (!editor || !isDomRuntime()) {
      return
    }

    const activeElement = document.activeElement
    const wasFocused = activeElement === editor
    const currentSnapshot = isInitialMount ? undefined : this.readDomSnapshot(editor)
    const nextText = this.value().getValue()
    const quotes = this.props.quotes ?? []
    const activeKeys = new Set<string>()
    const orderedEntries: { key: string, entry: ChatComposerTokenEntry, order: number }[] = []
    let insertedNewTokenHost: HTMLSpanElement | undefined
    let removedFocusedOffset: number | undefined

    quotes.forEach((quote, index) => {
      const key = ChatComposerEditor.getQuoteKey(quote, index)
      activeKeys.add(key)
      const existing = this.tokenEntries.get(key)

      if (existing) {
        const liveOffset = currentSnapshot?.offsets.get(key)
        existing.quote = quote
        existing.offset = Math.min(Math.max(0, liveOffset ?? existing.offset), nextText.length)
        orderedEntries.push({ key, entry: existing, order: index })
      } else {
        const host = document.createElement('span')
        host.setAttribute('contenteditable', 'false')
        host.setAttribute('data-chat-quote-token', key)

        const offset = this.hasUserInteracted
          ? Math.min(Math.max(0, this.lastCaretOffset), nextText.length)
          : 0
        const entry: ChatComposerTokenEntry = { host, offset, quote }
        this.tokenEntries.set(key, entry)
        orderedEntries.push({ key, entry, order: index })
        insertedNewTokenHost = host
      }
    })

    for (const key of Array.from(this.tokenEntries.keys())) {
      if (!activeKeys.has(key)) {
        const stale = this.tokenEntries.get(key)

        if (stale && activeElement && stale.host.contains(activeElement)) {
          removedFocusedOffset = currentSnapshot?.offsets.get(key) ?? stale.offset
        }

        stale?.host.remove()
        this.tokenEntries.delete(key)
      }
    }

    orderedEntries.sort((first, second) => (
      first.entry.offset !== second.entry.offset
        ? first.entry.offset - second.entry.offset
        : first.order - second.order
    ))

    const desiredNodes: Node[] = []
    let cursor = 0

    for (const { entry } of orderedEntries) {
      const clampedOffset = Math.min(Math.max(cursor, entry.offset), nextText.length)
      entry.offset = clampedOffset

      if (clampedOffset > cursor) {
        desiredNodes.push(document.createTextNode(nextText.slice(cursor, clampedOffset)))
      }

      desiredNodes.push(entry.host)
      cursor = clampedOffset
    }

    if (cursor < nextText.length) {
      desiredNodes.push(document.createTextNode(nextText.slice(cursor)))
    }

    if (nextText.endsWith('\n')) {
      const breakElement = document.createElement('br')
      breakElement.setAttribute('data-chat-composer-br', 'true')
      desiredNodes.push(breakElement)
    }

    if (!this.isDomEquivalent(editor, desiredNodes)) {
      editor.replaceChildren(...desiredNodes)
    }

    this.lastSyncedText = nextText
    this.isEmpty.value = nextText.length === 0 && orderedEntries.length === 0
    this.syncTokenHostsRef()

    if (wasFocused) {
      if (insertedNewTokenHost) {
        this.placeCaretRelativeToNode(insertedNewTokenHost, 'after')
      } else {
        this.placeCaretAtOffset(editor, Math.min(this.lastCaretOffset, nextText.length))
      }
    } else if (removedFocusedOffset !== undefined && !this.props.disabled) {
      editor.focus()
      this.placeCaretAtOffset(editor, Math.min(removedFocusedOffset, nextText.length))
      this.updateCaretOffset()
    }
  }

  /**
   * Reads DOM mutations after input, removes deleted tokens, enforces maxlength, and emits updated model text.
   *
   * Считывает изменения DOM после ввода, удаляет стёртые токены, проверяет maxlength и обновляет текстовую модель.
   * @param event triggering event / исходное событие
   */
  protected syncFromDom(event: Event): void {
    const editor = this.editorElement.value

    if (!editor) {
      return
    }

    const snapshot = this.readDomSnapshot(editor)
    let nextText = snapshot.text
    const maxlength = this.props.maxlength

    if (typeof maxlength === 'number' && Number.isFinite(maxlength) && maxlength >= 0 && nextText.length > maxlength) {
      nextText = nextText.slice(0, Math.floor(maxlength))
      this.lastSyncedText = ''
      this.value().setValue(nextText)
      this.reconcileExternalState()
      this.emits?.('input', nextText, event)
      return
    }

    const removedKeys: string[] = []

    for (const [key, entry] of this.tokenEntries.entries()) {
      if (snapshot.presentKeys.has(key)) {
        entry.offset = snapshot.offsets.get(key) ?? entry.offset
      } else {
        removedKeys.push(key)
      }
    }

    if (removedKeys.length > 0) {
      const quotes = this.props.quotes ?? []
      const removedPairs: { quote: ChatQuoteItem, index: number }[] = []

      for (const key of removedKeys) {
        const index = quotes.findIndex((item, itemIndex) => ChatComposerEditor.getQuoteKey(item, itemIndex) === key)
        const quote = index >= 0 ? quotes[index] : this.tokenEntries.get(key)?.quote

        this.tokenEntries.delete(key)

        if (quote) {
          removedPairs.push({ quote, index: index >= 0 ? index : 0 })
        }
      }

      this.syncTokenHostsRef()

      removedPairs
        .sort((first, second) => second.index - first.index)
        .forEach(({ quote, index }) => {
          this.emits?.('removeQuote', quote, index)
        })
    }

    this.lastSyncedText = nextText
    this.isEmpty.value = nextText.length === 0 && snapshot.presentKeys.size === 0

    if (this.isEmpty.value && editor.childNodes.length > 0) {
      editor.replaceChildren()
    } else if (!this.isEmpty.value) {
      this.ensureSentinelBreak(editor, nextText.endsWith('\n'))
    }

    this.updateCaretOffset()
    this.value().setValue(nextText)
    this.emits?.('input', nextText, event)
  }

  /**
   * Publishes a new shallow tokenHosts map whenever the mounted host set changes.
   *
   * Публикует обновлённую карту tokenHosts при изменении набора смонтированных хостов.
   */
  protected syncTokenHostsRef(): void {
    const nextHosts: Record<string, HTMLSpanElement> = {}
    const currentHosts = this.tokenHosts.value
    let changed = Object.keys(currentHosts).length !== this.tokenEntries.size

    for (const [key, entry] of this.tokenEntries.entries()) {
      nextHosts[key] = entry.host

      if (currentHosts[key] !== entry.host) {
        changed = true
      }
    }

    if (changed) {
      this.tokenHosts.value = nextHosts
    }
  }
}
