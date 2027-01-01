import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'href', type: 'string' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'target', type: 'string' },
  { name: 'type', type: 'string', option: ['alipay', 'baidu', 'dingtalk', 'discord', 'douyin', 'dzen', 'facebook', 'github', 'gitlab', 'habr', 'instagram', 'line', 'linkedin', 'medium', 'messenger', 'ok', 'pinterest', 'qq', 'reddit', 'skype', 'snapchat', 'telegram', 'tiktok', 'tumblr', 'twitter', 'viber', 'vk', 'wechat', 'weibo', 'whatsapp', 'x', 'xiaohongshu', 'youtube', 'zalo', 'zhihu', 'alipay', 'baidu', 'dingtalk', 'discord', 'douyin', 'dzen', 'facebook', 'github', 'gitlab', 'habr', 'instagram', 'line', 'linkedin', 'medium', 'messenger', 'ok', 'pinterest', 'qq', 'reddit', 'skype', 'snapchat', 'telegram', 'tiktok', 'tumblr', 'twitter', 'viber', 'vk', 'wechat', 'weibo', 'whatsapp', 'x', 'xiaohongshu', 'youtube', 'zalo', 'zhihu'] },
  { name: 'value', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default slot / Слот по умолчанию`, properties: [{ name: 'props', type: '((props?: Record<string, unknown> | undefined) => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const SocialItemWikiData: WikiDataItem = {
  component: 'SocialItem',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
