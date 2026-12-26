import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'align', type: 'string', option: ['start', 'center', 'end', 'stretch'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'arrowsPosition', type: 'string', option: ['inside', 'outside', 'bottom', 'top'] },
  { name: 'autoplay', type: 'number | boolean' },
  { name: 'autoplayDelay', type: 'number' },
  { name: 'autoplayDirection', type: 'string', option: ['next', 'previous'] },
  { name: 'bleed', type: 'boolean' },
  { name: 'buttonAutoplayAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonNextAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonPreviousAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'carouselItemAttrs', type: 'ConstrBind<CarouselItemProps>' },
  { name: 'carouselPaginationAttrs', type: 'ConstrBind<CarouselPaginationProps>' },
  { name: 'columns', type: 'string | number' },
  { name: 'control', type: 'boolean' },
  { name: 'drag', type: 'boolean' },
  { name: 'gap', type: 'string | number' },
  { name: 'hideArrowsIfFit', type: 'boolean' },
  { name: 'hideDisabledArrows', type: 'boolean' },
  { name: 'hideUnselected', type: 'boolean' },
  { name: 'iconArrowDown', type: 'IconValue<IconProps>' },
  { name: 'iconArrowLeft', type: 'IconValue<IconProps>' },
  { name: 'iconArrowRight', type: 'IconValue<IconProps>' },
  { name: 'iconArrowUp', type: 'IconValue<IconProps>' },
  { name: 'iconPause', type: 'IconValue<IconProps>' },
  { name: 'iconPlay', type: 'IconValue<IconProps>' },
  { name: 'itemAuto', type: 'boolean' },
  { name: 'itemWidth', type: 'string | number' },
  { name: 'list', type: 'readonly CarouselItemListItem[]' },
  { name: 'loop', type: 'boolean' },
  { name: 'modelSelected', type: 'string | number' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<number>' },
  { name: 'paginationPosition', type: 'string', option: ['inside', 'outside', 'top'] },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'pauseOnFocus', type: 'boolean' },
  { name: 'pauseOnHover', type: 'boolean' },
  { name: 'pauseOnInteraction', type: 'boolean' },
  { name: 'peek', type: 'string | number | boolean' },
  { name: 'selected', type: 'string | number' },
  { name: 'showArrows', type: 'boolean' },
  { name: 'showAutoplayControl', type: 'boolean' },
  { name: 'showPagination', type: 'boolean' },
  { name: 'smooth', type: 'boolean' },
  { name: 'snap', type: 'string', option: ['mandatory', 'proximity', 'none'] },
  { name: 'snapAlign', type: 'string', option: ['none', 'start', 'center', 'end'] },
  { name: 'snapStop', type: 'string', option: ['normal', 'always'] },
  { name: 'step', type: 'string', option: ['page', 'overlap'] },
  { name: 'tag', type: 'string' },
  { name: 'textCarousel', type: 'TextValue' },
  { name: 'textNext', type: 'TextValue' },
  { name: 'textPagination', type: 'TextValue' },
  { name: 'textPause', type: 'TextValue' },
  { name: 'textPlay', type: 'TextValue' },
  { name: 'textPrevious', type: 'TextValue' },
  { name: 'textSlide', type: 'TextValue' },
  { name: 'vertical', type: 'boolean' },
  { name: 'wheel', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'autoplay', description: `Slot for custom autoplay toggle button / Слот для пользовательской кнопки автовоспроизведения`, properties: [{ name: 'props', type: '(CarouselSlotAutoplay) | undefined' }] },
  { name: 'default', description: `Default slot for slide content / Слот по умолчанию для содержимого слайдов`, properties: [{ name: 'props', type: '(CarouselSlotDefault) | undefined' }] },
  { name: 'item', description: `Slot for customizing each slide rendered from list / Слот для кастомизации каждого слайда из list`, properties: [{ name: 'props', type: '(CarouselItemSlotDefault & { item: CarouselItemListItem; index: number; }) | undefined' }] },
  { name: 'next', description: `Slot for custom next control button / Слот для пользовательской кнопки «Вперёд»`, properties: [{ name: 'props', type: '(CarouselSlotControl) | undefined' }] },
  { name: 'pagination', description: `Slot for custom pagination component / Слот для пользовательской пагинации`, properties: [{ name: 'props', type: '(CarouselSlotPagination) | undefined' }] },
  { name: 'previous', description: `Slot for custom previous control button / Слот для пользовательской кнопки «Назад»`, properties: [{ name: 'props', type: '(CarouselSlotControl) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'autoplayChange', description: `Emitted when autoplay playing state changes / Вызывается при изменении состояния автовоспроизведения`, properties: [{ name: 'playing', type: 'boolean' }] },
  { name: 'change', description: `Emitted when the active slide changes / Вызывается при смене активного слайда`, properties: [{ name: 'selected', type: 'number' }, { name: 'detail', type: 'CarouselChangeDetail' }] },
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'reachEnd', description: `Emitted when scrolling reaches the end edge / Вызывается при достижении конечного края` },
  { name: 'reachStart', description: `Emitted when scrolling reaches the start edge / Вызывается при достижении начального края` },
  { name: 'scroll', description: `Emitted on track scroll updates / Вызывается при прокрутке дорожки`, properties: [{ name: 'detail', type: 'CarouselScrollDetail' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const CarouselMultipleWikiData: WikiDataItem = {
  component: 'CarouselMultiple',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
