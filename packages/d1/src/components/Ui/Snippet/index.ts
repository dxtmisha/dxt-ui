import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { SnippetEmits, SnippetSlots } from '@dxtmisha/constructor/Snippet'

import item from './D1Snippet.vue'

import type { SnippetProps } from './props'
export type { SnippetProps } from './props'

export const D1Snippet: DefineSetupFnComponent<
  SnippetProps,
  ShortEmitsToObject<SnippetEmits>,
  SlotsType<SnippetSlots>
> = item
