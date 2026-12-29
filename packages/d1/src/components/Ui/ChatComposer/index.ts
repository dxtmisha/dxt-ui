import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { ChatComposerEmits, ChatComposerSlots } from '@dxtmisha/constructor/ChatComposer'

import item from './D1ChatComposer.vue'

import type { ChatComposerProps } from './props'
export type { ChatComposerProps } from './props'

export const D1ChatComposer: DefineSetupFnComponent<
  ChatComposerProps,
  ShortEmitsToObject<ChatComposerEmits>,
  SlotsType<ChatComposerSlots>
> = item
