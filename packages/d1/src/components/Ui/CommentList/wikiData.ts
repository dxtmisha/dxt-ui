import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'itemAttrs', type: 'ConstrBind<CommentProps>' },
  { name: 'list', type: 'readonly CommentListData[]' },
  { name: 'maxDepth', type: 'number' },
  { name: 'textCommentEmpty', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Extra buttons of a comment / Дополнительные кнопки комментария`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] },
  { name: 'avatar', description: `Custom avatar of a comment / Пользовательский аватар комментария`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] },
  { name: 'content', description: `Replaces the text of a comment / Заменяет текст комментария`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] },
  { name: 'default', description: `Content after the list, for example a comment form / Содержимое после списка, например форма комментария`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'empty', description: `Empty state content / Содержимое пустого состояния`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'reply', description: `Content under a comment before its replies, for example a reply form / Содержимое под комментарием перед ответами, например форма ответа`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'edit', description: `The edit button was pressed / Нажата кнопка редактирования`, properties: [{ name: 'id', type: 'CommentId' }, { name: 'item', type: 'CommentListData' }] },
  { name: 'like', description: `The like button was pressed; 'liked' is the requested new state / Нажата «нравится»; 'liked' — запрошенное новое состояние`, properties: [{ name: 'liked', type: 'boolean' }, { name: 'id', type: 'CommentId' }, { name: 'item', type: 'CommentListData' }] },
  { name: 'remove', description: `The delete button was pressed / Нажата кнопка удаления`, properties: [{ name: 'id', type: 'CommentId' }, { name: 'item', type: 'CommentListData' }] },
  { name: 'reply', description: `The reply button was pressed / Нажата кнопка ответа`, properties: [{ name: 'id', type: 'CommentId' }, { name: 'item', type: 'CommentListData' }] }
  // :eventsList [!] System label / Системная метка
]

export const CommentListWikiData: WikiDataItem = {
  component: 'CommentList',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
