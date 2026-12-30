import type { DefineSetupFnComponent, ShortEmitsToObject, SlotsType } from 'vue'
import type { FormattedFileSizeEmits, FormattedFileSizeSlots } from '@dxtmisha/constructor/FormattedFileSize'

import item from './D1FormattedFileSize.vue'

import type { FormattedFileSizeProps } from './props'
export type { FormattedFileSizeProps } from './props'

export const D1FormattedFileSize: DefineSetupFnComponent<
  FormattedFileSizeProps,
  ShortEmitsToObject<FormattedFileSizeEmits>,
  SlotsType<FormattedFileSizeSlots>
> = item
