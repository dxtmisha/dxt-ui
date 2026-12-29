import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'autoGroup', type: 'boolean' },
  { name: 'autoScroll', type: 'boolean' },
  { name: 'badge', type: 'string | number | ConstrBind<BadgeProps>' },
  { name: 'badgeAttrs', type: 'ConstrBind<BadgeProps>' },
  { name: 'badgeDot', type: 'boolean' },
  { name: 'bordered', type: 'boolean' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'chatComposerAttrs', type: 'ConstrBind<ChatComposerProps>' },
  { name: 'chatMessageAttrs', type: 'ConstrBind<ChatMessageProps>' },
  { name: 'compact', type: 'boolean' },
  { name: 'droppable', type: 'boolean' },
  { name: 'emptyDescription', type: 'string' },
  { name: 'emptyTitle', type: 'string' },
  { name: 'fullHeight', type: 'boolean' },
  { name: 'highlightDuration', type: 'number' },
  { name: 'iconScrollBottom', type: 'IconValue<IconProps>' },
  { name: 'layout', type: 'string', option: ['bubbles', 'feed'] },
  { name: 'messages', type: 'ChatMessageItem[]' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'scrollbarAttrs', type: 'ConstrBind<ScrollbarProps>' },
  { name: 'scrollBottomThreshold', type: 'number' },
  { name: 'showComposer', type: 'boolean' },
  { name: 'showScrollBottom', type: 'boolean' },
  { name: 'suggestions', type: 'ChatChoiceOption[]' },
  { name: 'textChat', type: 'TextValue' },
  { name: 'textChatScrollBottom', type: 'TextValue' },
  { name: 'textChatTyping', type: 'TextValue' },
  { name: 'textDropzone', type: 'TextValue' },
  { name: 'typing', type: 'boolean' },
  { name: 'typingText', type: 'string' },
  { name: 'unreadCount', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Message list content (overrides declarative messages rendering) / Содержимое ленты сообщений`, properties: [{ name: 'props', type: '(ChatSlotData) | undefined' }] },
  { name: 'dropOverlay', description: `Custom drop overlay content / Пользовательское содержимое оверлея сброса файлов`, properties: [{ name: 'props', type: '(ChatSlotData) | undefined' }] },
  { name: 'empty', description: `Custom empty state slot / Пользовательский слот пустого состояния`, properties: [{ name: 'props', type: '(ChatSlotData) | undefined' }] },
  { name: 'footer', description: `Footer slot (typically containing ChatComposer) / Слот подвала (обычно содержит ChatComposer)`, properties: [{ name: 'props', type: '(ChatSlotData) | undefined' }] },
  { name: 'header', description: `Top header bar slot / Слот верхней шапки чата`, properties: [{ name: 'props', type: '(ChatSlotData) | undefined' }] },
  { name: 'message', description: `Per-item message renderer when using declarative messages / Пользовательский рендер каждого сообщения`, properties: [{ name: 'props', type: '({ message: ChatMessageItem; index: number; grouped: boolean; highlighted: boolean; }) | undefined' }] },
  { name: 'statusBar', description: `Custom status bar slot (e.g., typing indicator) / Пользовательский слот строки статуса`, properties: [{ name: 'props', type: '(ChatSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'attach', description: `Emitted when files are dropped onto the chat container or attached via embedded composer / Вызывается при сбросе файлов на чат или прикреплении через композер`, properties: [{ name: 'files', type: 'File[]' }] },
  { name: 'attachmentClick', description: `Forwarded when clicking a message attachment / Пробрасывается при клике по вложению`, properties: [{ name: 'item', type: 'ChatAttachmentItem' }, { name: 'index', type: 'number' }] },
  { name: 'attachReject', description: `Emitted when embedded composer rejects files / Вызывается при отклонении файлов встроенным композером`, properties: [{ name: 'files', type: 'File[]' }, { name: 'reason', type: 'ChatAttachmentRejectReason' }] },
  { name: 'choiceCancel', description: `Forwarded when cancelling choices / Пробрасывается при отмене выбора`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'choiceCustom', description: `Forwarded when requesting custom reply in choices / Пробрасывается при выборе своего ответа`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'choiceSelect', description: `Forwarded when selecting a choice option / Пробрасывается при выборе варианта ответа`, properties: [{ name: 'option', type: 'ChatChoiceOption' }, { name: 'value', type: 'ChatChoicesValue' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'choiceSubmit', description: `Forwarded when submitting choices / Пробрасывается при подтверждении варианта ответа`, properties: [{ name: 'value', type: 'ChatChoicesValue' }, { name: 'options', type: 'ChatChoiceOption[]' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'copy', description: `Forwarded when copying a message / Пробрасывается при копировании сообщения`, properties: [{ name: 'value', type: 'string' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'edit', description: `Forwarded when editing a message / Пробрасывается при редактировании сообщения`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'feedback', description: `Forwarded when toggling feedback on a message / Пробрасывается при оценке сообщения`, properties: [{ name: 'value', type: 'ChatMessageFeedback' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'quote', description: `Forwarded from declarative ChatMessage items / Пробрасывается из декларативных ChatMessage`, properties: [{ name: 'item', type: 'ChatQuoteItem' }] },
  { name: 'quoteClick', description: `Forwarded when clicking a quote in declarative ChatMessage items / Пробрасывается при клике по цитате`, properties: [{ name: 'item', type: 'ChatQuoteItem' }] },
  { name: 'regenerate', description: `Forwarded when regenerating a message / Пробрасывается при повторной генерации`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'retry', description: `Forwarded when retrying a failed message / Пробрасывается при повторе отправки`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'scrollBottom', description: `Emitted when scroll-to-bottom button is activated / Вызывается при нажатии на кнопку прокрутки вниз` },
  { name: 'stop', description: `Emitted when embedded composer requests stopping generation / Вызывается при остановке генерации встроенным композером` },
  { name: 'submit', description: `Emitted when embedded composer submits a message / Вызывается при отправке сообщения встроенным композером`, properties: [{ name: 'data', type: 'ChatComposerSubmitData' }] },
  { name: 'suggestionSelect', description: `Emitted when a starter suggestion is clicked in empty state / Вызывается при выборе стартовой подсказки`, properties: [{ name: 'option', type: 'ChatChoiceOption' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatWikiData: WikiDataItem = {
  component: 'Chat',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
