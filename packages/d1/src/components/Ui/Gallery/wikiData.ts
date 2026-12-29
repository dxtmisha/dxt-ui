import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'autoClose', type: 'boolean' },
  { name: 'buttonCloseAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonDownloadAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonHideAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonZoomInAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonZoomOutAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonZoomResetAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'carouselAttrs', type: 'ConstrBind<CarouselProps>' },
  { name: 'collageBarAttrs', type: 'ConstrBind<CollageBarPropsBasic>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'disableFocusReturn', type: 'boolean' },
  { name: 'galleryThumbnailsAttrs', type: 'ConstrBind<GalleryThumbnailsProps>' },
  { name: 'hideDelay', type: 'string | number' },
  { name: 'iconClose', type: 'IconValue<IconProps>' },
  { name: 'iconDownload', type: 'IconValue<IconProps>' },
  { name: 'iconHide', type: 'IconValue<IconProps>' },
  { name: 'iconZoomIn', type: 'IconValue<IconProps>' },
  { name: 'iconZoomOut', type: 'IconValue<IconProps>' },
  { name: 'iconZoomReset', type: 'IconValue<IconProps>' },
  { name: 'imageZoomAttrs', type: 'ConstrBind<ImageZoomProps>' },
  { name: 'list', type: 'GalleryItem[]' },
  { name: 'loop', type: 'boolean' },
  { name: 'maxZoom', type: 'number' },
  { name: 'modelOpen', type: 'boolean' },
  { name: 'modelSelected', type: 'string | number' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<number>' },
  { name: 'open', type: 'boolean' },
  { name: 'selected', type: 'string | number' },
  { name: 'showArrows', type: 'boolean' },
  { name: 'showCounter', type: 'boolean' },
  { name: 'showDownload', type: 'boolean' },
  { name: 'showHideButton', type: 'boolean' },
  { name: 'showThumbnails', type: 'boolean' },
  { name: 'showZoomControls', type: 'boolean' },
  { name: 'textDownload', type: 'TextValue' },
  { name: 'textGallery', type: 'TextValue' },
  { name: 'textGalleryCounter', type: 'TextValue' },
  { name: 'textHide', type: 'TextValue' },
  { name: 'textSlide', type: 'TextValue' },
  { name: 'textZoomIn', type: 'TextValue' },
  { name: 'textZoomOut', type: 'TextValue' },
  { name: 'textZoomReset', type: 'TextValue' },
  { name: 'windowAttrs', type: 'ConstrBind<WindowProps>' },
  { name: 'zoomStep', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'caption', properties: [{ name: 'props', type: '(GallerySlotCaption) | undefined' }] },
  { name: 'control', properties: [{ name: 'props', type: '(GallerySlotControl) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', properties: [{ name: 'selected', type: 'number' }, { name: 'item', type: 'GalleryItem | undefined' }] },
  { name: 'update:modelOpen', description: `Update model open event/ Событие обновления открытия модели`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:open', description: `Update open event/ Событие обновления открытия`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'window', properties: [{ name: 'options', type: 'WindowEmitOptions' }] },
  { name: 'zoom', properties: [{ name: 'zoom', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const GalleryWikiData: WikiDataItem = {
  component: 'Gallery',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
