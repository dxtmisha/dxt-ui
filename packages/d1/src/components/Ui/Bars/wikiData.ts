import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'action', type: 'boolean' },
  { name: 'actionBars', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'actionDescription', type: 'string | number' },
  { name: 'actionLabel', type: 'NumberOrString' },
  { name: 'backActionHide', type: 'boolean' },
  { name: 'backButton', type: 'ConstrBind<ButtonProps>' },
  { name: 'backHide', type: 'boolean' },
  { name: 'bars', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'iconBack', type: 'IconValue<IconProps>' },
  { name: 'iconClose', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'modelAction', type: 'boolean' },
  { name: 'onUpdate:action', type: 'ModelUpdateHandler<boolean>' },
  { name: 'onUpdate:modelAction', type: 'ModelUpdateHandler<boolean>' },
  { name: 'padding', type: 'string', option: ['sm', 'md', 'lg', 'ySm', 'yMd', 'yLg', 'none'] },
  { name: 'paddingByIndent', type: 'boolean' },
  { name: 'textClose', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actionBars', description: `Slot for displaying a list of buttons in action mode/ Слот для отображения списка кнопок в режиме действия`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'bars', description: `Slot for displaying a list of buttons/ Слот для отображения списка кнопок`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'default', description: `Default slot content/ Содержимое слота по умолчанию`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'description', description: `Description slot/ Слот описания`, properties: [{ name: 'props', type: '(any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'update:action', description: `Event for updating the action mode status/ Событие обновления статуса режима действия`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:modelAction', description: `Event for updating the action mode model status/ Событие обновления статуса модели режима действия`, properties: [{ name: 'value', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const BarsWikiData: WikiDataItem = {
  component: 'Bars',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
