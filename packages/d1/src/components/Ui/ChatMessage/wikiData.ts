import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'align', type: 'string', option: ['incoming', 'outgoing', 'center'] },
  { name: 'attachments', type: 'ChatAttachmentItem[]' },
  { name: 'authorBadge', type: 'string' },
  { name: 'authorName', type: 'string' },
  { name: 'avatar', type: 'string | ConstrBind<AvatarProps>' },
  { name: 'avatarAttrs', type: 'ConstrBind<AvatarProps>' },
  { name: 'badgeAttrs', type: 'ConstrBind<BadgeProps>' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'chatChoicesAttrs', type: 'ConstrBind<ChatChoicesProps>' },
  { name: 'chatQuoteAttrs', type: 'ConstrBind<ChatQuoteProps>' },
  { name: 'choices', type: 'ChatChoicesProps' },
  { name: 'content', type: 'string' },
  { name: 'copyable', type: 'boolean' },
  { name: 'delayHide', type: 'number' },
  { name: 'editable', type: 'boolean' },
  { name: 'feedback', type: 'string', option: ['like', 'dislike'] },
  { name: 'feedbackable', type: 'boolean' },
  { name: 'grouped', type: 'boolean' },
  { name: 'highlighted', type: 'boolean' },
  { name: 'iconCopied', type: 'IconValue<IconProps>' },
  { name: 'iconCopy', type: 'IconValue<IconProps>' },
  { name: 'iconDislike', type: 'IconValue<IconProps>' },
  { name: 'iconEdit', type: 'IconValue<IconProps>' },
  { name: 'iconLike', type: 'IconValue<IconProps>' },
  { name: 'iconQuote', type: 'IconValue<IconProps>' },
  { name: 'iconRegenerate', type: 'IconValue<IconProps>' },
  { name: 'iconRetry', type: 'IconValue<IconProps>' },
  { name: 'id', type: 'string' },
  { name: 'inputFileItemAttrs', type: 'ConstrBind<InputFileItemProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'layout', type: 'string', option: ['bubbles', 'feed'] },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'quotable', type: 'boolean' },
  { name: 'quotableSelection', type: 'boolean' },
  { name: 'quotes', type: 'ChatQuoteItem[]' },
  { name: 'regeneratable', type: 'boolean' },
  { name: 'retryable', type: 'boolean' },
  { name: 'role', type: 'string', option: ['user', 'assistant', 'operator', 'system'] },
  { name: 'selected', type: 'boolean' },
  { name: 'status', type: 'string', option: ['sending', 'sent', 'delivered', 'read', 'thinking', 'streaming', 'error'] },
  { name: 'textChatThinking', type: 'TextValue' },
  { name: 'textCopiedClipboard', type: 'TextValue' },
  { name: 'textCopy', type: 'TextValue' },
  { name: 'textDislike', type: 'TextValue' },
  { name: 'textEdit', type: 'TextValue' },
  { name: 'textError', type: 'TextValue' },
  { name: 'textLike', type: 'TextValue' },
  { name: 'textQuote', type: 'TextValue' },
  { name: 'textRegenerate', type: 'TextValue' },
  { name: 'textReply', type: 'TextValue' },
  { name: 'textRetry', type: 'TextValue' },
  { name: 'time', type: 'string' },
  { name: 'timePlacement', type: 'string', option: ['meta', 'footer'] },
  { name: 'timeTitle', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Extra custom action buttons appended to the action bar / Дополнительные кнопки действий в панели под сообщением`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'after', description: `Content rendered after the message bubble (e.g., RAG citations) / Содержимое после пузыря (например, источники)`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'attachments', description: `Custom attachments rendering slot / Пользовательский слот вложений`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'avatar', description: `Custom avatar slot / Пользовательский слот аватара`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'before', description: `Content rendered before the message bubble (e.g., AI reasoning accordion) / Содержимое перед пузырём (например, аккордеон рассуждений ИИ)`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'choices', description: `Custom choices slot overriding embedded ChatChoices / Пользовательский слот вариантов ответа`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'default', description: `Primary message body content (e.g., formatted Markdown, code blocks) / Основное содержимое сообщения (Markdown, блоки кода)`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'footer', description: `Custom footer area / Пользовательская нижняя зона сообщения`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] },
  { name: 'meta', description: `Custom metadata header slot / Пользовательский слот заголовка метаданных`, properties: [{ name: 'props', type: '(ChatMessageSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'attachmentClick', description: `Emitted when clicking an attachment / Вызывается при клике по вложению`, properties: [{ name: 'item', type: 'ChatAttachmentItem' }, { name: 'index', type: 'number' }] },
  { name: 'choiceCancel', description: `Forwarded when embedded ChatChoices cancels / Пробрасывается при отмене встроенного ChatChoices`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'choiceCustom', description: `Forwarded when embedded ChatChoices requests a custom answer / Пробрасывается при запросе своего ответа в ChatChoices`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'choiceSelect', description: `Forwarded when an option in embedded ChatChoices is selected / Пробрасывается при выборе варианта во встроенном ChatChoices`, properties: [{ name: 'option', type: 'ChatChoiceOption' }, { name: 'value', type: 'ChatChoicesValue' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'choiceSubmit', description: `Forwarded when embedded ChatChoices submits / Пробрасывается при отправке встроенного ChatChoices`, properties: [{ name: 'value', type: 'ChatChoicesValue' }, { name: 'options', type: 'ChatChoiceOption[]' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'copy', description: `Emitted after message text is copied / Вызывается после копирования текста сообщения`, properties: [{ name: 'value', type: 'string' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'edit', description: `Emitted when clicking edit action / Вызывается при нажатии на редактирование`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'feedback', description: `Emitted when toggling like/dislike feedback / Вызывается при переключении оценки лайк/дизлайк`, properties: [{ name: 'value', type: 'ChatMessageFeedback' }, { name: 'id?', type: 'string | undefined' }] },
  { name: 'quote', description: `Emitted when user quotes the whole message or a selected excerpt / Вызывается при цитировании всего сообщения или выделенного фрагмента`, properties: [{ name: 'item', type: 'ChatQuoteItem' }] },
  { name: 'quoteClick', description: `Emitted when clicking a quoted reference inside the message / Вызывается при клике по цитате внутри сообщения`, properties: [{ name: 'item', type: 'ChatQuoteItem' }] },
  { name: 'regenerate', description: `Emitted when clicking regenerate action / Вызывается при нажатии на повторную генерацию`, properties: [{ name: 'id?', type: 'string | undefined' }] },
  { name: 'retry', description: `Emitted when clicking retry action / Вызывается при нажатии на повтор отправки`, properties: [{ name: 'id?', type: 'string | undefined' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatMessageWikiData: WikiDataItem = {
  component: 'ChatMessage',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
