import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'animationSize', type: 'boolean' },
  { name: 'inDom', type: 'boolean' },
  { name: 'inDomSlide', type: 'string[]' },
  { name: 'modelSelected', type: 'MotionFadeSelectedValue' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<MotionFadeSelectedValue>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<MotionFadeSelectedValue>' },
  { name: 'selected', type: 'MotionFadeSelectedValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'end', description: `Event triggered at the end of animation / Событие завершения анимации`, properties: [{ name: 'selected', type: 'MotionFadeSelectedValue' }] },
  { name: 'start', description: `Event triggered at the start of animation / Событие начала анимации`, properties: [{ name: 'selected', type: 'MotionFadeSelectedValue' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'MotionFadeSelectedValue' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'MotionFadeSelectedValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const MotionFadeWikiData: WikiDataItem = {
  component: 'MotionFade',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
