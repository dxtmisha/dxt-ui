import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ajax', type: 'string | (() => NormalOrPromise<ListRecord<ListItemProps>>)' },
  { name: 'autoClose', type: 'boolean' },
  { name: 'barsAdaptive', type: 'string', option: ['showAlways', 'showSm', 'showMd', 'showLg', 'showXl', 'show2xl'] },
  { name: 'barsAttrs', type: 'ConstrBind<BarsProps>' },
  { name: 'barsBackHide', type: 'boolean' },
  { name: 'barsDescription', type: 'string' },
  { name: 'barsHide', type: 'boolean' },
  { name: 'barsLabel', type: 'string | number' },
  { name: 'barsList', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'cache', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'disableFocusReturn', type: 'boolean' },
  { name: 'embedded', type: 'boolean' },
  { name: 'filterMode', type: 'boolean' },
  { name: 'hideList', type: 'boolean' },
  { name: 'highlight', type: 'string' },
  { name: 'highlightLengthStart', type: 'number' },
  { name: 'isSelectedByValue', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<ListItemProps>' },
  { name: 'keyLabel', type: 'string' },
  { name: 'keyValue', type: 'string' },
  { name: 'lazy', type: 'boolean' },
  { name: 'lazyCacheHeight', type: 'boolean' },
  { name: 'lazyMargin', type: 'string' },
  { name: 'list', type: 'ListRecord<ListItemProps>' },
  { name: 'listAttrs', type: 'ConstrBind<ListProps>' },
  { name: 'liteThreshold', type: 'number' },
  { name: 'max', type: 'string | number' },
  { name: 'modelSelected', type: 'string' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<string>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<string>' },
  { name: 'request', type: 'ApiFetch' },
  { name: 'roleItem', type: 'string' },
  { name: 'roleList', type: 'string' },
  { name: 'selected', type: 'ListSelectedList' },
  { name: 'selectionStyle', type: 'string', option: ['checkbox', 'none', 'radio', 'checkmark'] },
  { name: 'showSearch', type: 'boolean' },
  { name: 'step', type: 'string | number' },
  { name: 'tag', type: 'string' },
  { name: 'windowAttrs', type: 'ConstrBind<WindowProps>' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'contextBottom', description: `Context slot for bottom area / Слот контекстной области снизу`, properties: [{ name: 'props', type: '(MenuControlItem) | undefined' }] },
  { name: 'contextTop', description: `Context slot for top area / Слот контекстной области сверху`, properties: [{ name: 'props', type: '(MenuControlItem) | undefined' }] },
  { name: 'control', description: `Control slot for window management / Слот управления для управления окном`, properties: [{ name: 'props', type: '(MenuControlItem) | undefined' }] },
  { name: 'footer', description: `Footer slot for window bottom/ Слот подвала для низа окна`, properties: [{ name: 'props', type: '(MenuControlItem) | undefined' }] },
  { name: 'title', description: `Title slot for window title/ Слот заголовка для заголовка окна`, properties: [{ name: 'props', type: '(MenuControlItem) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'bars', description: `Click event for bars/ Событие клика для панелей`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'barsBack', description: `Back button click event for bars/ Событие клика кнопки назад для панелей`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'barsLite', description: `Simple click event for bars/ Простое событие клика для панелей`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'barsTo', description: `Route navigation of a bar button/ Переход по маршруту из кнопки панели`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickSlot', description: `Event for clicking on a slot/ Событие клика по слоту`, properties: [{ name: 'value?', type: 'string | undefined' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'updateValue', description: `Event for updating the value/ Событие обновления значения`, properties: [{ name: 'value?', type: 'NumberOrStringOrBoolean | undefined' }] },
  { name: 'window', description: `Window event triggered on state change/ Событие окна при изменении состояния`, properties: [{ name: 'options', type: 'WindowEmitOptions' }] }
  // :eventsList [!] System label / Системная метка
]

export const MenuWikiData: WikiDataItem = {
  component: 'Menu',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
