import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'align', type: 'string', option: ['center', 'right', 'left'] },
  { name: 'autocapitalize', type: 'string', option: ['off', 'none', 'sentences', 'words', 'characters'] },
  { name: 'autocomplete', type: 'string' },
  { name: 'autocorrect', type: 'string', option: ['on', 'off'] },
  { name: 'autofocus', type: 'boolean' },
  { name: 'bounds', type: 'MapBounds' },
  { name: 'cancel', type: 'string', option: ['none', 'auto', 'always'] },
  { name: 'caption', type: 'string | number' },
  { name: 'captionDecorative', type: 'boolean' },
  { name: 'city', type: 'string' },
  { name: 'coordinates', type: 'MapCoordinates' },
  { name: 'counterId', type: 'string' },
  { name: 'counterShow', type: 'boolean' },
  { name: 'country', type: 'string' },
  { name: 'countryCode', type: 'string' },
  { name: 'delay', type: 'number' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'disableFocusReturn', type: 'boolean' },
  { name: 'district', type: 'string' },
  { name: 'enterKeyHint', type: 'string', option: ['enter', 'done', 'go', 'next', 'previous', 'search', 'send'] },
  { name: 'fetchDetails', type: 'boolean' },
  { name: 'fieldAttrs', type: 'ConstrBind<FieldProps>' },
  { name: 'fieldCounterAttrs', type: 'ConstrBind<FieldCounterProps>' },
  { name: 'fieldLabelAttrs', type: 'ConstrBind<FieldLabelProps>' },
  { name: 'fieldMessageAttrs', type: 'ConstrBind<FieldMessageProps>' },
  { name: 'focus', type: 'boolean' },
  { name: 'forceShowMessage', type: 'boolean' },
  { name: 'form', type: 'string' },
  { name: 'hasHtmlCode', type: 'boolean' },
  { name: 'helperId', type: 'string' },
  { name: 'helperMessage', type: 'string' },
  { name: 'href', type: 'string' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconTrailing', type: 'IconValue<IconProps>' },
  { name: 'iconTrailingDirOnly', type: 'boolean' },
  { name: 'iconTrailingPalette', type: 'boolean' },
  { name: 'iconTrailingTurnOnly', type: 'boolean' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'id', type: 'string | number' },
  { name: 'index', type: 'string | number' },
  { name: 'inputAttrs', type: 'ConstrBind<Record<string, any>>' },
  { name: 'inputMode', type: 'string', option: ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url'] },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'language', type: 'string' },
  { name: 'limit', type: 'number' },
  { name: 'loading', type: 'boolean | ConstrBind<ProgressProps>' },
  { name: 'match', type: 'FieldMatch' },
  { name: 'maxlength', type: 'NumberOrString' },
  { name: 'menuAttrs', type: 'ConstrBind<MenuProps>' },
  { name: 'minlength', type: 'NumberOrString' },
  { name: 'minQuery', type: 'number' },
  { name: 'modelCoordinates', type: 'MapCoordinates' },
  { name: 'modelPlace', type: 'MapPlaceData' },
  { name: 'modelValue', type: 'InputPlaceValue' },
  { name: 'name', type: 'string' },
  { name: 'near', type: 'MapCoordinates' },
  { name: 'onUpdate:coordinates', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:modelCoordinates', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:modelPlace', type: 'ModelUpdateHandler<MapPlaceData > | undefined' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<InputPlaceValue>' },
  { name: 'onUpdate:place', type: 'ModelUpdateHandler<MapPlaceData > | undefined' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<InputPlaceValue>' },
  { name: 'openOnFocus', type: 'boolean' },
  { name: 'place', type: 'MapPlaceData' },
  { name: 'placeholder', type: 'string' },
  { name: 'placesService', type: 'PlacesServiceContract<PlaceAbstract<unknown>>' },
  { name: 'placeType', type: 'string', option: ['region', 'country', 'city', 'district', 'street', 'address', 'pointOfInterest'] },
  { name: 'prefix', type: 'string | number' },
  { name: 'prefixId', type: 'string' },
  { name: 'provider', type: 'string', option: ['google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap', 'google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap'] },
  { name: 'providerCountryCode', type: 'string' },
  { name: 'queryPrefix', type: 'string | readonly string[]' },
  { name: 'querySeparator', type: 'string' },
  { name: 'radius', type: 'number' },
  { name: 'readonly', type: 'boolean' },
  { name: 'region', type: 'string' },
  { name: 'required', type: 'boolean' },
  { name: 'rules', type: 'readonly PlaceRuleSet<PlaceAbstract<unknown>>[]' },
  { name: 'selected', type: 'boolean' },
  { name: 'spaceValue', type: 'string' },
  { name: 'spellcheck', type: 'string', option: ['true', 'false'] },
  { name: 'street', type: 'string' },
  { name: 'strict', type: 'boolean' },
  { name: 'suffix', type: 'string | number' },
  { name: 'suffixId', type: 'string' },
  { name: 'tabindex', type: 'number' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'textCancel', type: 'TextValue' },
  { name: 'textNotFound', type: 'TextValue' },
  { name: 'textSelectPlace', type: 'TextValue' },
  { name: 'type', type: 'string', option: ['search', 'text'] },
  { name: 'validationCode', type: 'FieldValidityCode' },
  { name: 'validationId', type: 'string' },
  { name: 'validationMessage', type: 'string' },
  { name: 'value', type: 'InputPlaceValue' },
  { name: 'valueMode', type: 'string', option: ['string', 'object'] },
  { name: 'warning', type: 'boolean' },
  { name: 'warningId', type: 'string' },
  { name: 'warningMessage', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'caption', description: `Caption slot/ Слот заголовка`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'label', description: `Label slot content/ Содержимое слота метки`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'leading', description: `Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`, properties: [{ name: 'props', type: '(FieldControl) | undefined' }] },
  { name: 'prefix', description: `Prefix slot/ Слот префикса`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'suffix', description: `Suffix slot/ Слот суффикса`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'trailing', description: `Slot for displaying content after the input area / Слот для отображения контента после области ввода`, properties: [{ name: 'props', type: '(FieldControl) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'blur', description: `Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`, properties: [{ name: 'event', type: 'FocusEvent' }] },
  { name: 'change', description: `Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`, properties: [{ name: 'event', type: 'InputEvent | Event' }, { name: 'value', type: 'FieldValidationItem<InputPlaceValue>' }] },
  { name: 'changeLite', description: `Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`, properties: [{ name: 'value', type: 'FieldValidationItem<InputPlaceValue>' }] },
  { name: 'error', description: `Emitted when places service lookup fails / Событие ошибки запроса к сервису мест`, properties: [{ name: 'event', type: 'InputPlaceErrorEvent' }] },
  { name: 'focus', description: `Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`, properties: [{ name: 'event', type: 'FocusEvent' }] },
  { name: 'input', description: `Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`, properties: [{ name: 'event', type: 'InputEvent | Event' }, { name: 'value', type: 'FieldValidationItem<InputPlaceValue>' }] },
  { name: 'inputLite', description: `Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`, properties: [{ name: 'value', type: 'FieldValidationItem<InputPlaceValue>' }] },
  { name: 'select', description: `Emitted when a place is selected, providing both specific value and place objects / Событие выбора места с конкретным значением и объектами данных`, properties: [{ name: 'event', type: 'InputPlaceSelectEvent' }] },
  { name: 'suggestions', description: `Emitted when autocomplete suggestions are loaded / Событие получения списка подсказок автодополнения`, properties: [{ name: 'items', type: 'PlaceSuggestion[]' }, { name: 'serverQuery', type: 'string' }] },
  { name: 'update:coordinates', description: `Update coordinates event/ Событие обновления координат`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:modelCoordinates', description: `Update model coordinates event/ Событие обновления координат модели`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:modelPlace', description: `Update model place event/ Событие обновления места модели`, properties: [{ name: 'value', type: 'MapPlaceData | undefined' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'InputPlaceValue' }] },
  { name: 'update:place', description: `Update place event/ Событие обновления места`, properties: [{ name: 'value', type: 'MapPlaceData | undefined' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'InputPlaceValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const InputPlaceWikiData: WikiDataItem = {
  component: 'InputPlace',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
