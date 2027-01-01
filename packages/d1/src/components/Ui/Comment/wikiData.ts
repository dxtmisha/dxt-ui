import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'authorName', type: 'string' },
  { name: 'avatar', type: 'string | ConstrBind<AvatarProps>' },
  { name: 'avatarAttrs', type: 'ConstrBind<AvatarProps>' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'content', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'editable', type: 'boolean' },
  { name: 'iconEdit', type: 'IconValue<IconProps>' },
  { name: 'iconLike', type: 'IconValue<IconProps>' },
  { name: 'iconRemove', type: 'IconValue<IconProps>' },
  { name: 'iconReply', type: 'IconValue<IconProps>' },
  { name: 'id', type: 'CommentId' },
  { name: 'likeable', type: 'boolean' },
  { name: 'liked', type: 'boolean' },
  { name: 'likes', type: 'NumberOrString' },
  { name: 'rating', type: 'NumberOrString' },
  { name: 'ratingAttrs', type: 'ConstrBind<RatingProps>' },
  { name: 'ratingCount', type: 'NumberOrString' },
  { name: 'removable', type: 'boolean' },
  { name: 'replyable', type: 'boolean' },
  { name: 'textDelete', type: 'TextValue' },
  { name: 'textEdit', type: 'TextValue' },
  { name: 'textLike', type: 'TextValue' },
  { name: 'textReply', type: 'TextValue' },
  { name: 'time', type: 'string' },
  { name: 'timeTitle', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Extra buttons after the standard ones / Дополнительные кнопки после стандартных`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] },
  { name: 'avatar', description: `Custom avatar / Пользовательский аватар`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] },
  { name: 'default', description: `Replaces the comment text / Заменяет текст комментария`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] },
  { name: 'replies', description: `Replies and the reply form / Ответы и форма ответа`, properties: [{ name: 'props', type: '(CommentSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'edit', description: `The edit button was pressed / Нажата кнопка редактирования`, properties: [{ name: 'id?', type: 'CommentId | undefined' }] },
  { name: 'like', description: `The like button was pressed; 'liked' is the requested new state / Нажата «нравится»; 'liked' — запрошенное новое состояние`, properties: [{ name: 'liked', type: 'boolean' }, { name: 'id?', type: 'CommentId | undefined' }] },
  { name: 'remove', description: `The delete button was pressed / Нажата кнопка удаления`, properties: [{ name: 'id?', type: 'CommentId | undefined' }] },
  { name: 'reply', description: `The reply button was pressed / Нажата кнопка ответа`, properties: [{ name: 'id?', type: 'CommentId | undefined' }] }
  // :eventsList [!] System label / Системная метка
]

export const CommentWikiData: WikiDataItem = {
  component: 'Comment',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
