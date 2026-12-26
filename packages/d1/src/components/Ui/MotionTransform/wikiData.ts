import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'string', option: ['planeAlways', 'planeSm', 'planeMd', 'planeLg', 'planeXl', 'plane2xl'] },
  { name: 'animationHeadPosition', type: 'string', option: ['top', 'toBottom'] },
  { name: 'animationShow', type: 'boolean' },
  { name: 'ariaDescribedby', type: 'string' },
  { name: 'ariaLabelledby', type: 'string' },
  { name: 'autoClose', type: 'boolean' },
  { name: 'clickOpen', type: 'boolean' },
  { name: 'closeButton', type: 'boolean' },
  { name: 'headingLevel', type: 'string', option: ['1', '2', '3', '4', '5', '6'] },
  { name: 'iconClose', type: 'string' },
  { name: 'ignore', type: 'string | HTMLElement' },
  { name: 'ignoreSelector', type: 'string' },
  { name: 'inDom', type: 'boolean' },
  { name: 'modelOpen', type: 'boolean' },
  { name: 'onUpdate:modelOpen', type: 'ModelUpdateHandler<boolean>' },
  { name: 'onUpdate:open', type: 'ModelUpdateHandler<boolean>' },
  { name: 'open', type: 'boolean' },
  { name: 'roleBody', type: 'string' },
  { name: 'roleHead', type: 'string' },
  { name: 'section', type: 'boolean' },
  { name: 'tagBody', type: 'string' },
  { name: 'textClose', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'body', description: `Body slot for content / Слот тела для содержимого`, properties: [{ name: 'props', type: '(MotionTransformControlItem) | undefined' }] },
  { name: 'head', description: `Head slot for controls / Слот шапки для элементов управления`, properties: [{ name: 'props', type: '(MotionTransformControlItem) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'transform', description: `Event triggered on transformation completion / Событие, вызываемое при завершении трансформации`, properties: [{ name: 'event', type: 'Event | undefined' }, { name: 'options', type: 'MotionTransformEmitOptions' }] },
  { name: 'transformLite', description: `Lightweight transformation event / Облегченное событие трансформации`, properties: [{ name: 'options', type: 'MotionTransformEmitOptions' }] },
  { name: 'update:modelOpen', description: `Update model open event/ Событие обновления открытия модели`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:open', description: `Update open event/ Событие обновления открытия`, properties: [{ name: 'value', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const MotionTransformWikiData: WikiDataItem = {
  component: 'MotionTransform',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
