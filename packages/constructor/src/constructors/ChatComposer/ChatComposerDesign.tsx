import { h, mergeProps, Teleport, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { ChatComposer } from './ChatComposer'

import type { ChatQuoteItem } from '../ChatQuote'
import type { ChatAttachmentItem } from './basicTypes'
import type { ChatComposerProps } from './props'
import type {
  ChatComposerClasses,
  ChatComposerComponents,
  ChatComposerEmits,
  ChatComposerExpose,
  ChatComposerSlots
} from './types'

/**
 * ChatComposerDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatComposerDesign.
 */
export class ChatComposerDesign<
  COMP extends ChatComposerComponents,
  EXPOSE extends ChatComposerExpose,
  CLASSES extends ChatComposerClasses,
  P extends ChatComposerProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatComposerEmits,
    EXPOSE,
    ChatComposerSlots,
    CLASSES,
    P
  > {
  /** ChatComposer logic constructor / Логический конструктор ChatComposer */
  protected readonly item: ChatComposer

  /**
   * Constructor for creating a ChatComposerDesign instance.
   *
   * Конструктор для создания экземпляра ChatComposerDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatComposerEmits, P>,
    ItemConstructor: typeof ChatComposer = ChatComposer
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders optional header slot inside the composer card.
   *
   * Рендерит необязательный верхний слот внутри карточки композера.
   * @returns header VNodes / VNode шапки
   */
  readonly renderHeader = (): VNode[] => {
    if (!this.slots?.header) {
      return []
    }

    return [
      h('div', { key: 'header', class: this.classes?.value.header }, [this.slots.header(this.item.slotData)])
    ]
  }

  /**
   * Renders a single attachment item using InputFileItem or a clean built-in fallback.
   *
   * Рендерит одно вложение через InputFileItem или встроенный запасной элемент.
   * @param attachment attachment descriptor / описание вложения
   * @param index attachment index / индекс вложения
   * @returns attachment VNode / VNode вложения
   */
  readonly renderAttachmentItem = (
    attachment: ChatAttachmentItem,
    index: number
  ): VNode => {
    const files = this.item.i('files')

    if (this.components?.is('inputFileItem')) {
      const rendered = this.components.renderOne(
        'inputFileItem',
        mergeProps(
          {
            key: attachment.id,
            class: this.classes?.value.attachment,
            appearance: 'compact',
            value: {
              id: attachment.id,
              name: attachment.name,
              size: attachment.size,
              type: attachment.type,
              value: attachment.url,
              file: attachment.file
            },
            file: attachment.file,
            status: attachment.status ?? 'idle',
            confirmDelete: false,
            crop: false,
            ...(attachment.error ? { textError: attachment.error } : {}),
            ...(attachment.status === 'uploading'
              ? {
                  loading: typeof attachment.progress === 'number'
                    ? { value: attachment.progress, max: 100 }
                    : true
                }
              : {}),
            disabled: this.props.disabled,
            readonly: this.props.readonly,
            onDelete: () => files.onRemove(attachment, index),
            onRetry: () => files.onRetry(attachment, index)
          },
          this.props.inputFileItemAttrs ?? {}
        )
      )

      if (rendered) {
        return rendered
      }
    }

    const previewUrl = this.getSafePreviewUrl(attachment.url)
    const isImage = Boolean(previewUrl && (!attachment.type || attachment.type.startsWith('image/')))

    return h(
      'div',
      {
        'key': attachment.id,
        'class': [
          this.classes?.value.attachment,
          attachment.status ? this.naming.getSubClass(`attachment--${attachment.status}`) : undefined
        ],
        'data-attachment-id': attachment.id
      },
      [
        ...(isImage && previewUrl
          ? [h('img', { key: 'preview', src: previewUrl, alt: attachment.name })]
          : []),
        h('span', { key: 'name' }, attachment.name),
        ...(attachment.status === 'uploading' && typeof attachment.progress === 'number'
          ? [h('span', { key: 'progress' }, `${attachment.progress}%`)]
          : []),
        ...(attachment.status === 'error'
          ? [
              h(
                'button',
                {
                  'key': 'retry',
                  'type': 'button',
                  'disabled': this.props.disabled || this.props.readonly || undefined,
                  'aria-label': this.item.i('text').retry,
                  'onClick': () => files.onRetry(attachment, index)
                },
                this.item.i('text').retry ?? 'Retry'
              )
            ]
          : []),
        h(
          'button',
          {
            'key': 'remove',
            'type': 'button',
            'disabled': this.props.disabled || this.props.readonly || undefined,
            'aria-label': this.item.i('text').delete,
            'onClick': () => files.onRemove(attachment, index)
          },
          '×'
        )
      ]
    )
  }

  /**
   * Renders the attachments strip when attachments or slot are provided.
   *
   * Рендерит полосу прикреплённых файлов при наличии вложений или слота.
   * @returns attachments VNodes / VNode вложений
   */
  readonly renderAttachments = (): VNode[] => {
    if (this.slots?.attachments) {
      return [
        h('div', { key: 'attachments', class: this.classes?.value.attachments }, [this.slots.attachments(this.item.slotData)])
      ]
    }

    const attachments = this.props.attachments ?? []

    if (attachments.length === 0) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'attachments',
          class: this.classes?.value.attachments
        },
        attachments.map((attachment, index) => this.renderAttachmentItem(attachment, index))
      )
    ]
  }

  /**
   * Renders a single quote token via ChatQuote component or fallback chip.
   *
   * Рендерит одну цитату через компонент ChatQuote или запасной чип.
   * @param quote quote item / объект цитаты
   * @param index quote index / индекс цитаты
   * @returns quote VNode / VNode цитаты
   */
  readonly renderQuoteItem = (
    quote: ChatQuoteItem,
    index: number
  ): VNode => {
    const isInline = Boolean(this.props.quoteInline)
    const key = this.item.getQuoteKey(quote, index)

    if (this.components?.is('chatQuote')) {
      const rendered = this.components.renderOne(
        'chatQuote',
        mergeProps(
          {
            key,
            id: quote.id,
            messageId: quote.messageId,
            author: isInline ? undefined : quote.author,
            text: quote.text,
            ...(quote.icon ? { icon: quote.icon } : {}),
            maxLength: isInline ? this.props.quoteMaxLength : undefined,
            inline: isInline,
            removable: !this.props.readonly,
            clickable: isFilled(quote.messageId),
            disabled: this.props.disabled,
            onClick: () => this.item.onQuoteClick(quote),
            onRemove: () => this.item.onRemoveQuote(quote, index)
          },
          this.props.chatQuoteAttrs ?? {}
        )
      )

      if (rendered) {
        return rendered
      }
    }

    return h(
      'span',
      {
        'key': key,
        'data-chat-quote': key
      },
      [
        h('span', { key: 'text' }, `“ ${quote.text}`),
        ...(!this.props.readonly
          ? [
              h(
                'button',
                {
                  'key': 'remove',
                  'type': 'button',
                  'disabled': this.props.disabled || undefined,
                  'aria-label': this.item.i('text').delete,
                  'onClick': () => this.item.onRemoveQuote(quote, index)
                },
                '×'
              )
            ]
          : [])
      ]
    )
  }

  /**
   * Renders quotes container (above editor when block mode, or inline list inside editor).
   *
   * Рендерит контейнер цитат (над редактором в блочном режиме или встроенно внутри редактора).
   * @returns quotes VNodes / VNode цитат
   */
  readonly renderQuotes = (): VNode[] => {
    if (this.slots?.quotes) {
      return [
        h('div', { key: 'quotes', class: this.classes?.value.quotes }, [this.slots.quotes(this.item.slotData)])
      ]
    }

    const quotes = this.props.quotes ?? []

    if (quotes.length === 0) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'quotes',
          class: this.classes?.value.quotes
        },
        quotes.map((quote, index) => this.renderQuoteItem(quote, index))
      )
    ]
  }

  /**
   * Renders the built-in contenteditable inline-token editor where text flows freely on both sides of quote chips.
   *
   * Рендерит встроенный contenteditable-редактор, в котором текст свободно вводится слева и справа от чипов цитат.
   * @returns rich editor VNode / VNode строчного редактора
   */
  readonly renderRichEditor = (): VNode => {
    const placeholder = this.item.getPlaceholder()
    const quotes = this.props.quotes ?? []

    if (!this.item.isMounted.value) {
      const currentText = this.item.i('value').getValue()
      const isEmpty = currentText.length === 0 && quotes.length === 0

      return h(
        'div',
        {
          key: 'editor',
          class: this.classes?.value.editor
        },
        [
          h(
            'div',
            mergeProps(
              this.props.inputAttrs ?? {},
              {
                'key': 'richInputSsr',
                'class': this.classes?.value.input,
                'role': 'textbox',
                'aria-multiline': 'true',
                'aria-label': placeholder,
                'aria-disabled': this.props.disabled ? 'true' : undefined,
                'aria-readonly': this.props.readonly ? 'true' : undefined,
                'data-placeholder': placeholder,
                'data-empty': isEmpty ? 'true' : undefined
              }
            ),
            [
              ...quotes.map((quote, index) => {
                const tokenKey = this.item.getQuoteKey(quote, index)

                return h(
                  'span',
                  {
                    'key': tokenKey,
                    'contenteditable': 'false',
                    'data-chat-quote-token': tokenKey
                  },
                  [this.renderQuoteItem(quote, index)]
                )
              }),
              ...(currentText ? [currentText] : [])
            ]
          )
        ]
      )
    }

    const editor = this.item.i('editor')
    const hosts = editor.tokenHosts.value
    const isEditable = !this.props.disabled && !this.props.readonly
    const teleports: VNode[] = []

    quotes.forEach((quote, index) => {
      const key = this.item.getQuoteKey(quote, index)
      const host = hosts[key]

      if (host) {
        teleports.push(
          h(
            Teleport,
            {
              key: `teleport-${key}`,
              to: host
            },
            [this.renderQuoteItem(quote, index)]
          )
        )
      }
    })

    return h(
      'div',
      {
        key: 'editor',
        class: this.classes?.value.editor
      },
      [
        h(
          'div',
          mergeProps(
            this.props.inputAttrs ?? {},
            {
              'key': 'richInput',
              'ref': editor.editorElement,
              'class': this.classes?.value.input,
              'contenteditable': isEditable ? 'true' : 'false',
              'tabindex': this.props.disabled ? -1 : 0,
              'role': 'textbox',
              'aria-multiline': 'true',
              'aria-label': placeholder,
              'aria-disabled': this.props.disabled ? 'true' : undefined,
              'aria-readonly': this.props.readonly ? 'true' : undefined,
              'data-placeholder': placeholder,
              'data-empty': editor.isEmpty.value ? 'true' : undefined,
              'onInput': editor.onInput,
              'onKeydown': editor.onKeydown,
              'onKeyup': editor.onSelectionUpdate,
              'onMouseup': editor.onSelectionUpdate,
              'onPaste': editor.onPaste,
              'onCompositionstart': editor.onCompositionStart,
              'onCompositionend': editor.onCompositionEnd,
              'onFocus': editor.onFocus,
              'onBlur': editor.onBlur
            }
          )
        ),
        ...teleports
      ]
    )
  }

  /**
   * Renders the text input area (built-in contenteditable for quoteInline, otherwise TextareaAutosize or native textarea).
   *
   * Рендерит область ввода текста (contenteditable при quoteInline, иначе TextareaAutosize или нативный textarea).
   * @returns editor VNode / VNode редактора
   */
  readonly renderEditor = (): VNode => {
    if (this.item.isRichEditor()) {
      return this.renderRichEditor()
    }

    const valueController = this.item.i('value')
    const inputBinds = mergeProps(
      this.props.inputAttrs ?? {},
      this.item.getInputBinds()
    )

    const renderedAutosize = this.components?.is('textareaAutosize')
      ? this.components.renderOne(
          'textareaAutosize',
          mergeProps(
            this.props.textareaAttrs ?? {},
            {
              key: 'input',
              ref: this.item.inputElement,
              class: this.classes?.value.input,
              value: valueController.getValue(),
              autosize: this.props.autosize !== false,
              inputAttrs: inputBinds,
              onInput: valueController.onInput
            }
          )
        )
      : undefined

    const inputNode: VNode = renderedAutosize ?? h(
      'textarea',
      mergeProps(inputBinds, {
        key: 'input',
        ref: this.item.inputElement,
        class: this.classes?.value.input,
        value: valueController.getValue(),
        onInput: valueController.onInput
      })
    )

    return h(
      'div',
      {
        key: 'editor',
        class: this.classes?.value.editor
      },
      [
        ...(this.props.quoteInline ? this.renderQuotes() : []),
        inputNode
      ]
    )
  }

  /**
   * Renders the attach files trigger button.
   *
   * Рендерит кнопку прикрепления файлов.
   * @returns attach button VNodes / VNode кнопки прикрепления
   */
  readonly renderAttachButton = (): VNode[] => {
    if (this.props.attachable === false) {
      return []
    }

    const buttonNodes = this.item.callInstance('buttonAttach', item => item.render(), [])

    if (buttonNodes.length > 0) {
      return buttonNodes
    }

    return [
      h(
        'button',
        {
          'key': 'attachButton',
          'type': 'button',
          'class': this.classes?.value.attachButton,
          'disabled': !this.item.i('files').isAttachable() || undefined,
          'aria-label': this.item.i('text').attachFile,
          'onClick': this.item.i('files').openPicker
        },
        '+'
      )
    ]
  }

  /**
   * Renders the send/stop action button.
   *
   * Рендерит кнопку отправки или остановки генерации.
   * @returns submit button VNodes / VNode кнопки отправки/остановки
   */
  readonly renderSubmitButton = (): VNode[] => {
    const buttonNodes = this.item.callInstance('buttonSubmit', item => item.render(), [])

    if (buttonNodes.length > 0) {
      return buttonNodes
    }

    const isStreaming = Boolean(this.props.streaming)
    const isDisabled = isStreaming
      ? Boolean(this.props.disabled)
      : !this.item.i('value').canSubmit()

    return [
      h(
        'button',
        {
          'key': 'submitButton',
          'type': 'button',
          'class': this.classes?.value.submitButton,
          'disabled': isDisabled || undefined,
          'aria-label': isStreaming ? this.item.i('text').stop : this.item.i('text').send,
          'onClick': this.item.i('value').submit
        },
        isStreaming ? '■' : '↑'
      )
    ]
  }

  /**
   * Renders the bottom toolbar with attach button, custom slots, and submit/stop button.
   *
   * Рендерит нижний тулбар с кнопкой прикрепления, слотами и кнопкой отправки/остановки.
   * @returns toolbar VNode / VNode тулбара
   */
  readonly renderToolbar = (): VNode => h(
    'div',
    {
      key: 'toolbar',
      class: this.classes?.value.toolbar
    },
    [
      h(
        'div',
        {
          key: 'toolbarStart',
          class: this.classes?.value.toolbarStart
        },
        [
          ...this.renderAttachButton(),
          ...(this.slots?.toolbarStart ? [this.slots.toolbarStart(this.item.slotData)] : [])
        ]
      ),
      h(
        'div',
        {
          key: 'toolbarEnd',
          class: this.classes?.value.toolbarEnd
        },
        [
          ...(this.slots?.toolbarEnd ? [this.slots.toolbarEnd(this.item.slotData)] : []),
          ...this.renderSubmitButton()
        ]
      )
    ]
  )

  /**
   * Renders optional footer slot inside the composer card.
   *
   * Рендерит необязательный нижний слот внутри карточки композера.
   * @returns footer VNodes / VNode подвала
   */
  readonly renderFooter = (): VNode[] => {
    if (!this.slots?.footer) {
      return []
    }

    return [
      h('div', { key: 'footer', class: this.classes?.value.footer }, [this.slots.footer(this.item.slotData)])
    ]
  }

  /**
   * Renders the visually hidden native file input when attachable is enabled.
   *
   * Рендерит скрытый нативный input[type=file] при включённом прикреплении файлов.
   * @returns file input VNodes / VNode скрытого поля файла
   */
  readonly renderFileInput = (): VNode[] => {
    if (this.props.attachable === false) {
      return []
    }

    const files = this.item.i('files')

    return [
      h('input', mergeProps(
        AriaStaticInclude.hidden(),
        {
          key: 'fileInput',
          ref: files.fileInputElement,
          type: 'file',
          tabindex: -1,
          class: this.classes?.value.fileInput,
          accept: this.props.accept,
          multiple: this.props.multiple !== false,
          disabled: !files.isAttachable() || undefined,
          onChange: files.onFileChange
        }
      ))
    ]
  }

  /**
   * Validates that an attachment preview URL uses a safe scheme.
   *
   * Проверяет, что URL превью вложения использует безопасную схему.
   * @param url candidate preview URL / исходный URL превью
   * @returns safe URL or undefined / безопасный URL или undefined
   */
  protected getSafePreviewUrl(url?: string): string | undefined {
    if (!isFilled(url)) {
      return undefined
    }

    const trimmed = url.trim()

    if (/^(?:https?:\/\/|blob:|data:image\/|\/(?!\/))/i.test(trimmed)) {
      return trimmed
    }

    return undefined
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      focus: () => this.item.focus(),
      blur: () => this.item.blur(),
      clear: () => this.item.i('value').clear(),
      openFilePicker: () => this.item.i('files').openPicker(),
      submit: () => this.item.i('value').submit(),
      getValue: () => this.item.i('value').getValue(),
      getSegments: () => this.item.getSegments()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        header: this.naming.getSubClass('header'),
        attachments: this.naming.getSubClass('attachments'),
        attachment: this.naming.getSubClass('attachment'),
        quotes: this.naming.getSubClass('quotes'),
        editor: this.naming.getSubClass('editor'),
        input: this.naming.getSubClass('input'),
        toolbar: this.naming.getSubClass('toolbar'),
        toolbarStart: this.naming.getSubClass('toolbarStart'),
        toolbarEnd: this.naming.getSubClass('toolbarEnd'),
        attachButton: this.naming.getSubClass('attachButton'),
        submitButton: this.naming.getSubClass('submitButton'),
        footer: this.naming.getSubClass('footer'),
        fileInput: this.naming.getSubClass('fileInput')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderHeader(),
        ...this.renderAttachments(),
        ...(!this.props.quoteInline ? this.renderQuotes() : []),
        this.renderEditor(),
        this.renderToolbar(),
        ...this.renderFooter(),
        ...this.renderFileInput()
      ]
    )
  }
}
