import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'direction', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'iconFitMarkers', type: 'IconValue' },
  { name: 'iconFullscreen', type: 'IconValue' },
  { name: 'iconFullscreenExit', type: 'IconValue' },
  { name: 'mapControlGeolocationAttrs', type: 'ConstrBind<MapControlGeolocationProps>' },
  { name: 'mapControlMapTypeAttrs', type: 'ConstrBind<MapControlMapTypeProps>' },
  { name: 'mapControlScaleAttrs', type: 'ConstrBind<MapControlScaleProps>' },
  { name: 'mapControlZoomAttrs', type: 'ConstrBind<MapControlZoomProps>' },
  { name: 'position', type: 'string', option: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'] },
  { name: 'showFitMarkers', type: 'boolean' },
  { name: 'showFullscreen', type: 'boolean' },
  { name: 'showGeolocation', type: 'boolean' },
  { name: 'showMapType', type: 'boolean' },
  { name: 'showScale', type: 'boolean' },
  { name: 'showZoom', type: 'boolean' },
  { name: 'textMapControls', type: 'TextValue' },
  { name: 'textMapFitMarkers', type: 'TextValue' },
  { name: 'textMapFullscreen', type: 'TextValue' },
  { name: 'textMapFullscreenExit', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom composed map controls rendered inside the toolbar / Пользовательские контролы карты внутри панели`, properties: [{ name: 'props', type: '({ disabled: boolean; isFullscreen: boolean; }) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'fitMarkers', description: `Emitted when fit-markers button is clicked / Событие нажатия кнопки показа всех меток` },
  { name: 'fullscreenToggle', description: `Emitted when fullscreen toggle button is clicked / Событие переключения полноэкранного режима`, properties: [{ name: 'fullscreen', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapControlsWikiData: WikiDataItem = {
  component: 'MapControls',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
